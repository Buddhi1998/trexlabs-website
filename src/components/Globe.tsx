import { useEffect, useRef, useState } from "react";
import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  BackSide,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CatmullRomCurve3,
  CircleGeometry,
  Clock,
  Color,
  ConeGeometry,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  HemisphereLight,
  LatheGeometry,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Matrix4,
  NormalBlending,
  PerspectiveCamera,
  Points,
  Quaternion,
  RingGeometry,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  SRGBColorSpace,
  TorusGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { LAND } from "../data/land";
import { HUB, MARKETS, type Market } from "../data/markets";
import { clamp, prefersReducedMotion } from "../lib/motion";
import { FLY_EVENT, type FlyDetail } from "../lib/events";
import { THEME_EVENT } from "../lib/theme";

/**
 * The Trex Labs 3D globe: a WebGL sphere with dotted continents, flight arcs from
 * Sri Lanka to each market, pulsing pins and labels. Drag to turn it.
 *
 * To fly it from outside (the story sections and market buttons do this), dispatch
 * `trex:fly` on any element inside the same `[data-globe-scope]`, or pass `focus`.
 */

export type GlobeConfig = {
  lat?: number;
  lon?: number;
  /** Degrees per frame of idle spin. */
  spin?: number;
  /** Keep the idle turn between these longitudes (degrees), swinging back and forth, so the land with our markets stays in view. */
  sway?: [number, number];
  /** "all" shows every label, true/undefined only the hub and the focused market, false none. */
  labels?: "all" | boolean;
  focus?: string | null;
  markets?: Market[];
  hub?: Market;
  light?: boolean;
  /** Christmas extras (Santa hat, snowman, presents on the arcs). Shown only while html.xmas is set. */
  festive?: boolean;
};

type Props = {
  config?: GlobeConfig;
  label?: string;
  className?: string;
};

const D2R = Math.PI / 180;
const C = {
  cyan: new Color("#12E2F0"),
  blue: new Color("#1A56DB"),
  coral: new Color("#FF6B4A"),
  ice: new Color("#8AF6FF"),
};

/** Colours for a globe on a dark section and on a light one (light mode, or light sections). */
const PALETTE = {
  dark: { deep: "#030A24", mid: "#0A2160", hi: "#1D4DB0", rim: "#12E2F0", dotA: "#4D86FF", dotB: "#A6F2FF", grid: "#8CBEFF", gridA: 0.07, arc: "#12E2F0", atmoIn: "#12E2F0", atmoOut: "#1A56DB", atmoK: 1 },
  light: { deep: "#BCD0F2", mid: "#D6E4FA", hi: "#F2F7FF", rim: "#1A56DB", dotA: "#1A56DB", dotB: "#3D7BFF", grid: "#1A56DB", gridA: 0.09, arc: "#1A56DB", atmoIn: "#3D7BFF", atmoOut: "#1A56DB", atmoK: 0.45 },
};
type Pal = (typeof PALETTE)["dark"];

/** Unit vector for a lat/lon in degrees; lon 0 faces +z (the camera at rest). */
function vec(lat: number, lon: number, r = 1) {
  const la = lat * D2R, lo = lon * D2R;
  return new Vector3(Math.cos(la) * Math.sin(lo) * r, Math.sin(la) * r, Math.cos(la) * Math.cos(lo) * r);
}

/** Great-circle arc that lifts off the surface, like a flight path. */
function arcPoints(a: Market, b: Market, n = 72) {
  const A = vec(a.lat, a.lon), B = vec(b.lat, b.lon);
  const d = A.angleTo(B);
  const pts: Vector3[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const p = new Vector3().copy(A).multiplyScalar(Math.sin((1 - t) * d) / Math.sin(d))
      .add(new Vector3().copy(B).multiplyScalar(Math.sin(t * d) / Math.sin(d)));
    p.normalize().multiplyScalar(1 + Math.sin(Math.PI * t) * (0.08 + d * 0.09));
    pts.push(p);
  }
  return pts;
}

/* ---------- shaders ---------- */

const oceanVert = /* glsl */ `
varying vec3 vN; varying vec3 vP;
void main(){ vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position,1.); vP = mv.xyz; gl_Position = projectionMatrix * mv; }`;
const oceanFrag = /* glsl */ `
uniform vec3 uDeep; uniform vec3 uMid; uniform vec3 uHi; uniform vec3 uRim;
varying vec3 vN; varying vec3 vP;
void main(){
  vec3 n = normalize(vN);
  vec3 L = normalize(vec3(-0.55, 0.6, 0.75));
  float diff = clamp(dot(n, L) * .5 + .5, 0., 1.);
  vec3 col = mix(uDeep, uMid, smoothstep(.15, .85, diff));
  col = mix(col, uHi, pow(diff, 6.) * .9);
  float rim = pow(1. - clamp(n.z, 0., 1.), 2.6);
  col += uRim * rim * .55;
  float spec = pow(max(dot(reflect(-L, n), vec3(0.,0.,1.)), 0.), 24.);
  col += vec3(.55,.8,1.) * spec * .18;
  gl_FragColor = vec4(col, 1.);
}`;

const atmoVert = /* glsl */ `
varying vec3 vN;
void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`;
const atmoFrag = /* glsl */ `
uniform vec3 uColor; uniform float uPower; uniform float uStrength; uniform float uScale;
varying vec3 vN;
void main(){
  // Back faces of a slightly larger sphere: r is the distance from the centre in units of this
  // sphere's radius. Full glow at the planet's edge (1/uScale), none at this sphere's edge.
  float r = sqrt(clamp(1. - vN.z * vN.z, 0., 1.));
  float i = pow(clamp((1. - r) / (1. - 1. / uScale), 0., 1.), uPower);
  gl_FragColor = vec4(uColor, i * uStrength);
}`;

const dotVert = /* glsl */ `
uniform float uSize; uniform float uPx;
varying float vF;
void main(){
  vec3 n = normalize(normalMatrix * normalize(position));
  vF = n.z;
  vec4 mv = modelViewMatrix * vec4(position,1.);
  gl_PointSize = uSize * uPx * (.7 + clamp(vF,0.,1.) * .45);
  gl_Position = projectionMatrix * mv;
}`;
const dotFrag = /* glsl */ `
uniform vec3 uA; uniform vec3 uB;
varying float vF;
void main(){
  if (vF < .02) discard;
  vec2 c = gl_PointCoord - .5;
  float d = length(c);
  if (d > .5) discard;
  float f = clamp(vF, 0., 1.);
  float a = mix(.25, .95, smoothstep(.1, .8, f)) * smoothstep(.5, .32, d);
  gl_FragColor = vec4(mix(uA, uB, smoothstep(.2,.85,f)), a);
}`;

const pulseVert = /* glsl */ `
varying float vT;
void main(){ vT = uv.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`;
const pulseFrag = /* glsl */ `
uniform float uPhase; uniform vec3 uHead; uniform vec3 uTail;
varying float vT;
void main(){
  float w = .18;
  float k = (vT - (uPhase - w)) / w;
  if (k < 0. || k > 1. || vT > uPhase) discard;
  gl_FragColor = vec4(mix(uTail, uHead, k), k);
}`;

/* ---------- scene parts ---------- */
/*
 * Built with plain three.js (named imports, so only the parts used are shipped). The scene, colours and timing
 * are the same as the earlier React Three Fiber version, including its renderer defaults (ACES tone mapping,
 * sRGB output, transparent background).
 */

type Tick = (t: number) => void;
type Ctx = { camera: PerspectiveCamera; size: { width: number; height: number }; layer: HTMLElement; pxRatio: number };

function landDots() {
  const geo = new BufferGeometry();
  const pos = new Float32Array((LAND.length / 2) * 3);
  for (let i = 0; i < LAND.length / 2; i++) {
    const v = vec(LAND[2 * i] / 10, LAND[2 * i + 1] / 10, 1.004);
    pos.set([v.x, v.y, v.z], i * 3);
  }
  geo.setAttribute("position", new BufferAttribute(pos, 3));
  return geo;
}

function graticule(pal: Pal, bag: Bag) {
  const pts: number[] = [];
  const push = (a: Vector3, b: Vector3) => pts.push(a.x, a.y, a.z, b.x, b.y, b.z);
  for (let la = -60; la <= 60; la += 30) for (let lo = -180; lo < 180; lo += 4) push(vec(la, lo, 1.002), vec(la, lo + 4, 1.002));
  for (let lo = -180; lo < 180; lo += 30) for (let la = -80; la < 80; la += 4) push(vec(la, lo, 1.002), vec(la + 4, lo, 1.002));
  const g = bag(new BufferGeometry());
  g.setAttribute("position", new Float32BufferAttribute(pts, 3));
  return new LineSegments(g, bag(new LineBasicMaterial({ color: pal.grid, transparent: true, opacity: pal.gridA, depthWrite: false })));
}

type Bag = <T extends { dispose(): void }>(x: T) => T;

function arc(from: Market, to: Market, index: number, focused: boolean, pal: Pal, bag: Bag, ticks: Tick[], festive = false) {
  const curve = new CatmullRomCurve3(arcPoints(from, to));
  const group = new Group();
  const baseMat = bag(new MeshBasicMaterial({ color: C.cyan, transparent: true, opacity: 0.38, depthWrite: false }));
  group.add(new Mesh(bag(new TubeGeometry(curve, 96, 0.0045, 6, false)), baseMat));
  const uniforms = { uPhase: { value: 0 }, uHead: { value: C.ice.clone() }, uTail: { value: C.coral.clone() } };
  uniforms.uHead.value.set(pal === PALETTE.light ? "#1A56DB" : C.ice);
  const pulseMat = bag(
    new ShaderMaterial({
      vertexShader: pulseVert,
      fragmentShader: pulseFrag,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: pal === PALETTE.light ? NormalBlending : AdditiveBlending,
    }),
  );
  group.add(new Mesh(bag(new TubeGeometry(curve, 160, 0.009, 8, false)), pulseMat));
  const head = festive ? gift(bag) : new Mesh(bag(new SphereGeometry(0.014, 12, 12)), bag(new MeshBasicMaterial({ color: "#ffffff" })));
  group.add(head);
  ticks.push((t) => {
    const ph = (t * 0.35 + index * 0.27) % 1.3;
    uniforms.uPhase.value = ph;
    head.visible = ph < 1;
    if (ph < 1) head.position.copy(curve.getPointAt(clamp(ph, 0, 1)));
    if (festive) head.rotation.set(t * 1.7 + index, t * 2.3, 0);
    baseMat.color.set(focused ? C.coral : pal.arc);
    baseMat.opacity = focused ? 0.9 : 0.38;
  });
  return group;
}

function pin(m: Market, hub: boolean, focused: boolean, index: number, showLabel: boolean, pal: Pal, bag: Bag, ticks: Tick[], ctx: Ctx) {
  const pos = vec(m.lat, m.lon, 1.006);
  const group = new Group();
  group.position.copy(pos);
  group.quaternion.copy(new Quaternion().setFromUnitVectors(new Vector3(0, 0, 1), pos.clone().normalize()));
  const color = hub ? C.coral : new Color(pal.arc);
  const hi = focused || hub;
  group.add(new Mesh(bag(new CircleGeometry(hi ? 0.026 : 0.019, 24)), bag(new MeshBasicMaterial({ color }))));
  const dot = new Mesh(bag(new CircleGeometry(hi ? 0.011 : 0.008, 16)), bag(new MeshBasicMaterial({ color: "#ffffff" })));
  dot.position.set(0, 0, 0.001);
  group.add(dot);
  const ringMat = bag(new MeshBasicMaterial({ color, transparent: true, depthWrite: false, side: DoubleSide }));
  const ring = new Mesh(bag(new RingGeometry(0.02, 0.026, 40)), ringMat);
  group.add(ring);

  // Labels are plain HTML laid over the canvas (crisp text), positioned each frame.
  let label: HTMLDivElement | null = null;
  if (showLabel) {
    label = document.createElement("div");
    label.className = "globe-label" + (hi ? " hi" : "");
    label.textContent = m.label;
    ctx.layer.appendChild(label);
    const el = label;
    bag({ dispose: () => el.remove() });
  }
  const tmp = new Vector3();
  ticks.push((t) => {
    const p = (t * 0.8 + index * 0.3) % 1;
    ring.scale.setScalar(1 + p * (hi ? 5.5 : 3.5));
    ringMat.opacity = (1 - p) * 0.9;
    if (label) {
      group.getWorldPosition(tmp);
      const facing = tmp.clone().normalize().dot(ctx.camera.position.clone().normalize());
      tmp.project(ctx.camera);
      const x = (tmp.x * 0.5 + 0.5) * ctx.size.width, y = (-tmp.y * 0.5 + 0.5) * ctx.size.height;
      label.style.transform = `translate(${x + 12}px, ${y - 25}px)`;
      label.style.opacity = String(clamp((facing - 0.1) * 3, 0, 1));
    }
  });
  return group;
}

function atmosphere(pal: Pal, bag: Bag) {
  const blending = pal === PALETTE.light ? NormalBlending : AdditiveBlending; // on white, adding light does nothing
  const shell = (color: string, power: number, strength: number, scale: number, seg: number) => {
    const uniforms = { uColor: { value: new Color(color) }, uPower: { value: power }, uStrength: { value: strength * pal.atmoK }, uScale: { value: scale } };
    const mesh = new Mesh(
      bag(new SphereGeometry(1, seg, seg)),
      bag(new ShaderMaterial({ vertexShader: atmoVert, fragmentShader: atmoFrag, uniforms, side: BackSide, transparent: true, depthWrite: false, blending })),
    );
    mesh.scale.setScalar(scale);
    return mesh;
  };
  return [shell(pal.atmoIn, 2.4, 0.75, 1.12, 64), shell(pal.atmoOut, 1.6, 0.5, 1.26, 48)];
}

/* ---------- Christmas extras (original designs, lit like real objects) ---------- */

const std = (bag: Bag, color: string, roughness = 0.6, metalness = 0) => bag(new MeshStandardMaterial({ color, roughness, metalness }));

/** A small present: red box, gold ribbon both ways, carried along the flight arcs. */
function gift(bag: Bag) {
  const g = new Group();
  const s = 0.034;
  g.add(new Mesh(bag(new BoxGeometry(s, s, s)), std(bag, "#D7263D", 0.45)));
  const gold = std(bag, "#F2C14E", 0.3, 0.6);
  g.add(new Mesh(bag(new BoxGeometry(s * 1.04, s * 1.04, s * 0.26)), gold));
  g.add(new Mesh(bag(new BoxGeometry(s * 0.26, s * 1.04, s * 1.04)), gold));
  return g;
}

/** Santa hat resting on top of the globe, drooping to the left. Does not turn with the Earth. */
function santaHat(bag: Bag, ticks: Tick[]) {
  const hat = new Group();
  // Cone profile, then bend it so the tip flops over.
  const prof: Vector2[] = [];
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    prof.push(new Vector2(0.61 * Math.pow(1 - t, 1.1) + 0.004, t * 0.66));
  }
  const geo = bag(new LatheGeometry(prof, 64));
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i), t = y / 0.66;
    pos.setX(i, pos.getX(i) - 0.46 * t * t);
    pos.setY(i, y - 0.24 * t * t * t);
  }
  geo.computeVertexNormals();
  const red = std(bag, "#C8102E", 0.75);
  const cone = new Mesh(geo, red);
  hat.add(cone);
  const fur = std(bag, "#F5F7FA", 1);
  const band = new Mesh(bag(new TorusGeometry(0.63, 0.085, 20, 72)), fur);
  band.rotation.x = Math.PI / 2;
  hat.add(band);
  const pom = new Mesh(bag(new SphereGeometry(0.08, 24, 24)), fur);
  pom.position.set(-0.47, 0.66 - 0.24 - 0.02, 0);
  hat.add(pom);
  hat.position.set(-0.05, 0.8, 0.1);
  hat.rotation.set(0.3, 0, 0.12);
  ticks.push((t) => {
    // a slow, soft sway of the tip
    hat.rotation.z = 0.12 + Math.sin(t * 0.9) * 0.025;
  });
  return hat;
}

/** A snowman standing on the globe's upper right shoulder, facing the visitor. Does not turn with the Earth. */
function snowman(bag: Bag, ticks: Tick[]) {
  const man = new Group();
  const snow = std(bag, "#FFFFFF", 0.95);
  const ball = (r: number, y: number) => {
    const m = new Mesh(bag(new SphereGeometry(r, 32, 32)), snow);
    m.position.y = y;
    man.add(m);
  };
  ball(0.078, 0.06);
  ball(0.058, 0.175);
  ball(0.042, 0.265);
  const coal = std(bag, "#1B1F2A", 0.5);
  const dot = (r: number, x: number, y: number, z: number) => {
    const m = new Mesh(bag(new SphereGeometry(r, 10, 10)), coal);
    m.position.set(x, y, z);
    man.add(m);
  };
  dot(0.0065, -0.014, 0.275, 0.037);
  dot(0.0065, 0.014, 0.275, 0.037);
  dot(0.007, 0, 0.19, 0.056);
  dot(0.007, 0, 0.16, 0.057);
  dot(0.008, 0, 0.09, 0.077);
  const nose = new Mesh(bag(new ConeGeometry(0.008, 0.045, 14)), std(bag, "#F08A24", 0.55));
  nose.rotation.x = Math.PI / 2;
  nose.position.set(0, 0.262, 0.06);
  man.add(nose);
  // scarf in brand coral, with a hanging tail
  const scarfMat = std(bag, "#FF6B4A", 0.8);
  const scarf = new Mesh(bag(new TorusGeometry(0.043, 0.012, 12, 32)), scarfMat);
  scarf.rotation.x = Math.PI / 2;
  scarf.position.y = 0.225;
  man.add(scarf);
  const tail = new Mesh(bag(new BoxGeometry(0.018, 0.06, 0.008)), scarfMat);
  tail.position.set(0.024, 0.195, 0.045);
  tail.rotation.z = 0.25;
  man.add(tail);
  // top hat with a brand-blue band
  const black = std(bag, "#151925", 0.45);
  const brim = new Mesh(bag(new CylinderGeometry(0.05, 0.05, 0.007, 32)), black);
  brim.position.y = 0.3;
  man.add(brim);
  const crown = new Mesh(bag(new CylinderGeometry(0.031, 0.031, 0.052, 32)), black);
  crown.position.y = 0.329;
  man.add(crown);
  const hband = new Mesh(bag(new CylinderGeometry(0.0315, 0.0315, 0.011, 32)), std(bag, "#1A56DB", 0.4));
  hband.position.y = 0.31;
  man.add(hband);
  // twig arms
  const wood = std(bag, "#6B4A2E", 0.9);
  const arm = (side: number) => {
    const a = new Mesh(bag(new CylinderGeometry(0.0035, 0.004, 0.1, 6)), wood);
    a.position.set(side * 0.095, 0.2, 0);
    a.rotation.z = side * -1.05;
    man.add(a);
  };
  arm(-1);
  arm(1);
  // Stand on the sphere, up = outward normal, front facing the camera.
  const surf = new Vector3(0.6, 0.6, 0.53).normalize(); // where he stands
  const up = new Vector3(0, 1, 0).lerp(surf, 0.3).normalize(); // mostly upright, leaning out a little
  const fwd = new Vector3(0, 0, 1).sub(up.clone().multiplyScalar(up.z)).normalize();
  const right = new Vector3().crossVectors(up, fwd).normalize();
  const holder = new Group();
  holder.quaternion.setFromRotationMatrix(new Matrix4().makeBasis(right, up, fwd));
  holder.position.copy(surf.clone().multiplyScalar(0.985));
  man.scale.setScalar(1.45);
  holder.add(man);
  ticks.push((t) => {
    man.rotation.z = Math.sin(t * 1.3) * 0.05;
    man.rotation.y = Math.sin(t * 0.6) * 0.18;
  });
  return holder;
}

/** Everything that depends on the palette, focus or labels. Rebuilt (cheaply) when one of them changes. */
function buildWorld(pal: Pal, focus: string | null, cfg: GlobeConfig, ctx: Ctx, dots: BufferGeometry) {
  const items: { dispose(): void }[] = [];
  const bag: Bag = (x) => (items.push(x), x);
  const ticks: Tick[] = [];
  const root = new Group();
  root.add(...atmosphere(pal, bag));
  const earth = new Group();
  root.add(earth);
  earth.add(
    new Mesh(
      bag(new SphereGeometry(1, 96, 96)),
      bag(
        new ShaderMaterial({
          vertexShader: oceanVert,
          fragmentShader: oceanFrag,
          uniforms: { uDeep: { value: new Color(pal.deep) }, uMid: { value: new Color(pal.mid) }, uHi: { value: new Color(pal.hi) }, uRim: { value: new Color(pal.rim) } },
        }),
      ),
    ),
  );
  earth.add(graticule(pal, bag));
  const dotUniforms = { uSize: { value: 2.6 }, uPx: { value: ctx.pxRatio }, uA: { value: new Color(pal.dotA) }, uB: { value: new Color(pal.dotB) } };
  earth.add(new Points(dots, bag(new ShaderMaterial({ vertexShader: dotVert, fragmentShader: dotFrag, uniforms: dotUniforms, transparent: true, depthWrite: false }))));
  const markets = cfg.markets ?? MARKETS;
  const hub = cfg.hub ?? HUB;
  const festive = !!cfg.festive && typeof document !== "undefined" && document.documentElement.classList.contains("xmas");
  markets.filter((m) => m.key !== hub.key).forEach((m, i) => earth.add(arc(hub, m, i, focus === m.key, pal, bag, ticks, festive)));
  if (festive) {
    // Soft studio light for the 3D extras only (the globe's own shaders ignore lights).
    root.add(new HemisphereLight("#FFFFFF", pal === PALETTE.light ? "#9DB7F0" : "#1A3C8F", 1.6));
    const sun = new DirectionalLight("#FFFFFF", 2.2);
    sun.position.set(-2, 3, 4);
    root.add(sun);
    root.add(santaHat(bag, ticks), snowman(bag, ticks));
  }
  markets.forEach((m, i) => {
    const isHub = m.key === hub.key;
    const hi = focus === m.key || isHub;
    const show = cfg.labels !== false && (hi || cfg.labels === "all");
    earth.add(pin(m, isHub, focus === m.key, i, show, pal, bag, ticks, ctx));
  });
  return {
    root,
    earth,
    dotUniforms,
    tick: (t: number) => ticks.forEach((f) => f(t)),
    dispose: () => items.forEach((x) => x.dispose()),
  };
}

type View = { lat: number; lon: number };

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export function Globe({ config = {}, label = "Rotating globe showing Trex Labs in Sri Lanka connected to its markets", className }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const mount = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false); // start WebGL only once the globe is close to the viewport
  const visible = useRef(false);
  const [focus, setFocus] = useState<string | null>(config.focus ?? null);
  const [gl] = useState(() => typeof document !== "undefined" && hasWebGL());
  const flyTo = useRef<View | null>(null);
  const dragging = useRef({ dx: 0, dy: 0, active: false, x: 0, y: 0 });
  const cfg = { spin: 0.06, ...config };
  const cfgRef = useRef(cfg);
  cfgRef.current = cfg;
  const [light, setLight] = useState(!!config.light);
  const pal = light ? PALETTE.light : PALETTE.dark;
  const state = useRef<{ rebuild(pal: Pal, focus: string | null): void; wake(): void } | null>(null);

  // A globe takes the light palette when its section is light or mist (outside dark "island" cards).
  // The theme switch re-colours sections and then fires `trex:theme`, so check again then.
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const check = () => {
      const sec = el.closest("section, footer");
      setLight(!!sec && /\b(light|mist)\b/.test(sec.className) && !el.closest(".island"));
    };
    check();
    window.addEventListener(THEME_EVENT, check);
    return () => window.removeEventListener(THEME_EVENT, check);
  }, []);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        visible.current = e.isIntersecting;
        if (e.isIntersecting) {
          setNear(true);
          state.current?.wake();
        }
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    // Story sections and market buttons fly the globe with a DOM event.
    const scope = el.closest("[data-globe-scope]") ?? el;
    const onFly = (e: Event) => {
      const d = (e as CustomEvent<FlyDetail>).detail;
      flyTo.current = { lat: d.lat, lon: d.lon };
      setFocus(d.key ?? null);
    };
    scope.addEventListener(FLY_EVENT, onFly);
    return () => {
      io.disconnect();
      scope.removeEventListener(FLY_EVENT, onFly);
    };
  }, []);

  // The renderer, camera and frame loop: created once, when the globe first comes near the screen.
  useEffect(() => {
    const box = mount.current;
    const layer = host.current;
    if (!gl || !near || !box || !layer) return;
    const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.setClearColor(0x000000, 0);
    const maxDpr = window.innerWidth < 760 ? 1.5 : 2;
    renderer.setPixelRatio(Math.min(Math.max(window.devicePixelRatio || 1, 1), maxDpr));
    renderer.domElement.style.display = "block";
    box.appendChild(renderer.domElement);
    const camera = new PerspectiveCamera(35, 1, 0.1, 20);
    // In the Christmas season a festive globe sits a little further back, to make room for the hat.
    const roomy = !!cfgRef.current.festive && document.documentElement.classList.contains("xmas");
    camera.position.set(0, 0, roomy ? 4.6 : 4);
    camera.lookAt(0, 0, 0);
    const scene = new Scene();
    const ctx: Ctx = { camera, size: { width: 1, height: 1 }, layer, pxRatio: renderer.getPixelRatio() };
    const dots = landDots();
    let world = buildWorld(pal, focus, cfgRef.current, ctx, dots);
    scene.add(world.root);

    const resize = () => {
      const w = box.clientWidth || 1, h = box.clientHeight || 1;
      ctx.size.width = w;
      ctx.size.height = h;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (!raf) frame(performance.now());
    });
    ro.observe(box);

    const reduce = prefersReducedMotion();
    const view: View = { lat: (cfgRef.current.lat ?? 10) * D2R, lon: (cfgRef.current.lon ?? 80) * D2R };
    let vel = 0, held = 0, dir = 1, cur = focus;
    const clock = new Clock();
    let raf = 0;

    const step = (dt: number) => {
      const c = cfgRef.current;
      const v = view;
      const drag = dragging.current;
      const k = Math.min(dt * 60, 3);
      if (drag.active) {
        const R = Math.min(ctx.size.width, ctx.size.height) * 0.4;
        const nl = v.lon - drag.dx / R;
        vel = nl - v.lon;
        v.lon = nl;
        v.lat = clamp(v.lat + drag.dy / R, -1.1, 1.1);
        drag.dx = drag.dy = 0;
        flyTo.current = null;
      } else if (flyTo.current) {
        let t = flyTo.current.lon * D2R;
        while (t - v.lon > Math.PI) t -= Math.PI * 2;
        while (t - v.lon < -Math.PI) t += Math.PI * 2;
        const tl = clamp(flyTo.current.lat * D2R * 0.75, -1, 1);
        const e = 1 - Math.pow(1 - 0.06, k);
        v.lon += (t - v.lon) * e;
        v.lat += (tl - v.lat) * e;
        if (Math.abs(t - v.lon) < 0.002) {
          v.lon = t;
          flyTo.current = null;
          held = performance.now();
        }
      } else if (Math.abs(vel) > 0.0005) {
        v.lon += vel * k;
        vel *= Math.pow(0.94, k);
      } else if (!reduce && (!cur || performance.now() - held > 9000)) {
        if (c.sway) {
          // Ease the turn down near each end and swing back, instead of rolling on into empty ocean.
          const [a, b] = c.sway;
          const deg = ((((v.lon / D2R) % 360) + 540) % 360) - 180;
          if (deg > b) dir = -1;
          else if (deg < a) dir = 1;
          const edge = Math.min(deg - a, b - deg);
          const ease = edge > 0 ? 0.25 + 0.75 * Math.min(edge / 25, 1) : 1;
          v.lon += (c.spin ?? 0.06) * D2R * k * dir * ease;
        } else v.lon += (c.spin ?? 0.06) * D2R * k;
      }
      world.earth.rotation.set(v.lat, -v.lon, 0, "XYZ");
      world.dotUniforms.uSize.value = clamp(ctx.size.width / 230, 1.6, 3.6);
    };

    const frame = (_now: number) => {
      raf = 0;
      const dt = clock.getDelta();
      step(dt);
      world.tick(clock.elapsedTime);
      renderer.render(scene, camera);
      // Like a frameloop that stops while the globe is off screen.
      if (visible.current) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    state.current = {
      rebuild(p, f) {
        cur = f;
        scene.remove(world.root);
        world.dispose();
        world = buildWorld(p, f, cfgRef.current, ctx, dots);
        scene.add(world.root);
        if (!raf) frame(performance.now());
      },
      wake() {
        if (!raf) raf = requestAnimationFrame(frame);
      },
    };

    return () => {
      cancelAnimationFrame(raf);
      raf = 0;
      ro.disconnect();
      state.current = null;
      world.dispose();
      dots.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
    // Built once per mount; palette and focus changes go through rebuild() below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gl, near]);

  // Palette (light/dark section) or focused market changed: swap the scene contents, keep the renderer and view.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    state.current?.rebuild(pal, focus);
  }, [pal, focus]);

  const onDown = (e: React.PointerEvent) => {
    dragging.current = { dx: 0, dy: 0, active: true, x: e.clientX, y: e.clientY };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    const d = dragging.current;
    if (!d.active) return;
    d.dx += e.clientX - d.x;
    d.dy += e.clientY - d.y;
    d.x = e.clientX;
    d.y = e.clientY;
  };
  const onUp = () => {
    dragging.current.active = false;
  };

  return (
    <div
      ref={host}
      className={"globe-3d" + (light ? " is-light" : "") + (className ? " " + className : "")}
      role="img"
      aria-label={label}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      {!gl && <div className="globe-fallback" />}
      {gl && near && (
        // Same box structure as before, so the layout and labels sit exactly where they did.
        <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", pointerEvents: "auto" }}>
          <div ref={mount} style={{ width: "100%", height: "100%" }} />
        </div>
      )}
    </div>
  );
}
