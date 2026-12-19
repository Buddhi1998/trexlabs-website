import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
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
};

type Props = {
  config?: GlobeConfig;
  label?: string;
  className?: string;
};

const D2R = Math.PI / 180;
const C = {
  cyan: new THREE.Color("#12E2F0"),
  blue: new THREE.Color("#1A56DB"),
  coral: new THREE.Color("#FF6B4A"),
  ice: new THREE.Color("#8AF6FF"),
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
  return new THREE.Vector3(Math.cos(la) * Math.sin(lo) * r, Math.sin(la) * r, Math.cos(la) * Math.cos(lo) * r);
}

/** Great-circle arc that lifts off the surface, like a flight path. */
function arcPoints(a: Market, b: Market, n = 72) {
  const A = vec(a.lat, a.lon), B = vec(b.lat, b.lon);
  const d = A.angleTo(B);
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const p = new THREE.Vector3().copy(A).multiplyScalar(Math.sin((1 - t) * d) / Math.sin(d))
      .add(new THREE.Vector3().copy(B).multiplyScalar(Math.sin(t * d) / Math.sin(d)));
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

function useDotTexture() {
  return useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array((LAND.length / 2) * 3);
    for (let i = 0; i < LAND.length / 2; i++) {
      const v = vec(LAND[2 * i] / 10, LAND[2 * i + 1] / 10, 1.004);
      pos.set([v.x, v.y, v.z], i * 3);
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return geo;
  }, []);
}

function Graticule({ pal }: { pal: Pal }) {
  const geo = useMemo(() => {
    const pts: number[] = [];
    const push = (a: THREE.Vector3, b: THREE.Vector3) => pts.push(a.x, a.y, a.z, b.x, b.y, b.z);
    for (let la = -60; la <= 60; la += 30)
      for (let lo = -180; lo < 180; lo += 4) push(vec(la, lo, 1.002), vec(la, lo + 4, 1.002));
    for (let lo = -180; lo < 180; lo += 30)
      for (let la = -80; la < 80; la += 4) push(vec(la, lo, 1.002), vec(la + 4, lo, 1.002));
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, []);
  return (
    <lineSegments geometry={geo}>
      <lineBasicMaterial color={pal.grid} transparent opacity={pal.gridA} depthWrite={false} />
    </lineSegments>
  );
}

function Arc({ from, to, index, focused, pal }: { from: Market; to: Market; index: number; focused: boolean; pal: Pal }) {
  const { curve, tube, pulseTube } = useMemo(() => {
    const c = new THREE.CatmullRomCurve3(arcPoints(from, to));
    return {
      curve: c,
      tube: new THREE.TubeGeometry(c, 96, 0.0045, 6, false),
      pulseTube: new THREE.TubeGeometry(c, 160, 0.009, 8, false),
    };
  }, [from, to]);
  const pulseMat = useRef<THREE.ShaderMaterial>(null);
  const head = useRef<THREE.Mesh>(null);
  const baseMat = useRef<THREE.MeshBasicMaterial>(null);
  const uniforms = useMemo(
    () => ({ uPhase: { value: 0 }, uHead: { value: C.ice.clone() }, uTail: { value: C.coral.clone() } }),
    [],
  );
  useEffect(() => {
    uniforms.uHead.value.set(pal === PALETTE.light ? "#1A56DB" : C.ice);
  }, [pal, uniforms]);
  useFrame(({ clock }) => {
    const ph = (clock.elapsedTime * 0.35 + index * 0.27) % 1.3;
    if (pulseMat.current) pulseMat.current.uniforms.uPhase.value = ph;
    if (head.current) {
      head.current.visible = ph < 1;
      if (ph < 1) head.current.position.copy(curve.getPointAt(clamp(ph, 0, 1)));
    }
    if (baseMat.current) {
      baseMat.current.color.set(focused ? C.coral : pal.arc);
      baseMat.current.opacity = focused ? 0.9 : 0.38;
    }
  });
  return (
    <group>
      <mesh geometry={tube}>
        <meshBasicMaterial ref={baseMat} color={C.cyan} transparent opacity={0.38} depthWrite={false} />
      </mesh>
      <mesh geometry={pulseTube}>
        <shaderMaterial
          ref={pulseMat}
          vertexShader={pulseVert}
          fragmentShader={pulseFrag}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={pal === PALETTE.light ? THREE.NormalBlending : THREE.AdditiveBlending}
        />
      </mesh>
      <mesh ref={head}>
        <sphereGeometry args={[0.014, 12, 12]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

function Pin({ m, hub, focused, index, showLabel, pal }: { m: Market; hub: boolean; focused: boolean; index: number; showLabel: boolean; pal: Pal }) {
  const ring = useRef<THREE.Mesh>(null);
  const ringMat = useRef<THREE.MeshBasicMaterial>(null);
  const labelEl = useRef<HTMLDivElement>(null);
  const group = useRef<THREE.Group>(null);
  const { camera, size } = useThree();
  const pos = useMemo(() => vec(m.lat, m.lon, 1.006), [m]);
  const quat = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), pos.clone().normalize()), [pos]);
  const color = hub ? C.coral : new THREE.Color(pal.arc);
  const hi = focused || hub;
  const tmp = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ clock }) => {
    const p = (clock.elapsedTime * 0.8 + index * 0.3) % 1;
    if (ring.current && ringMat.current) {
      const s = 1 + p * (hi ? 5.5 : 3.5);
      ring.current.scale.setScalar(s);
      ringMat.current.opacity = (1 - p) * 0.9;
    }
    // Label: project to screen and fade on the far side.
    if (labelEl.current && group.current) {
      group.current.getWorldPosition(tmp);
      const facing = tmp.clone().normalize().dot(camera.position.clone().normalize());
      tmp.project(camera);
      const x = (tmp.x * 0.5 + 0.5) * size.width, y = (-tmp.y * 0.5 + 0.5) * size.height;
      labelEl.current.style.transform = `translate(${x + 12}px, ${y - 25}px)`;
      labelEl.current.style.opacity = String(clamp((facing - 0.1) * 3, 0, 1));
    }
  });
  return (
    <group ref={group} position={pos} quaternion={quat}>
      <mesh>
        <circleGeometry args={[hi ? 0.026 : 0.019, 24]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <mesh position={[0, 0, 0.001]}>
        <circleGeometry args={[hi ? 0.011 : 0.008, 16]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh ref={ring}>
        <ringGeometry args={[0.02, 0.026, 40]} />
        <meshBasicMaterial ref={ringMat} color={color} transparent depthWrite={false} side={THREE.DoubleSide} />
      </mesh>
      {showLabel && <LabelPortal el={labelEl} text={m.label} hi={hi} />}
    </group>
  );
}

/** Labels are plain HTML laid over the canvas (crisp text), positioned each frame by Pin. */
function LabelPortal({ el, text, hi }: { el: React.RefObject<HTMLDivElement | null>; text: string; hi: boolean }) {
  const layer = useThree((s) => s.gl.domElement.closest(".globe-3d"));
  useEffect(() => {
    if (!layer) return;
    const d = document.createElement("div");
    d.className = "globe-label" + (hi ? " hi" : "");
    d.textContent = text;
    layer.appendChild(d);
    el.current = d;
    return () => {
      d.remove();
      el.current = null;
    };
  }, [layer, text, hi, el]);
  return null;
}

type View = { lat: number; lon: number };

function Earth({ cfg, focus, flyTo, dragging, pal }: {
  pal: Pal;
  cfg: Required<Pick<GlobeConfig, "spin">> & GlobeConfig;
  focus: string | null;
  flyTo: React.RefObject<View | null>;
  dragging: React.RefObject<{ dx: number; dy: number; active: boolean }>;
}) {
  const group = useRef<THREE.Group>(null);
  const dots = useDotTexture();
  const { gl } = useThree();
  const reduce = prefersReducedMotion();
  const markets = cfg.markets ?? MARKETS;
  const hub = cfg.hub ?? HUB;
  const view = useRef<View>({ lat: (cfg.lat ?? 10) * D2R, lon: (cfg.lon ?? 80) * D2R });
  const vel = useRef(0);
  const held = useRef(0);
  const dir = useRef(1);

  const dotUniforms = useMemo(
    () => ({ uSize: { value: 2.6 }, uPx: { value: gl.getPixelRatio() }, uA: { value: new THREE.Color("#4D86FF") }, uB: { value: new THREE.Color("#A6F2FF") } }),
    [gl],
  );
  const oceanUniforms = useMemo(
    () => ({
      uDeep: { value: new THREE.Color("#030A24") },
      uMid: { value: new THREE.Color("#0A2160") },
      uHi: { value: new THREE.Color("#1D4DB0") },
      uRim: { value: new THREE.Color("#12E2F0") },
    }),
    [],
  );

  // Light mode and light sections swap the palette in place, without rebuilding the scene.
  useEffect(() => {
    dotUniforms.uA.value.set(pal.dotA);
    dotUniforms.uB.value.set(pal.dotB);
    oceanUniforms.uDeep.value.set(pal.deep);
    oceanUniforms.uMid.value.set(pal.mid);
    oceanUniforms.uHi.value.set(pal.hi);
    oceanUniforms.uRim.value.set(pal.rim);
  }, [pal, dotUniforms, oceanUniforms]);

  useFrame((state, dt) => {
    const v = view.current;
    const drag = dragging.current;
    const k = Math.min(dt * 60, 3);
    if (drag.active) {
      const R = Math.min(state.size.width, state.size.height) * 0.4;
      const nl = v.lon - drag.dx / R;
      vel.current = nl - v.lon;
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
        held.current = performance.now();
      }
    } else if (Math.abs(vel.current) > 0.0005) {
      v.lon += vel.current * k;
      vel.current *= Math.pow(0.94, k);
    } else if (!reduce && (!focus || performance.now() - held.current > 9000)) {
      if (cfg.sway) {
        // Ease the turn down near each end and swing back, instead of rolling on into empty ocean.
        const [a, b] = cfg.sway;
        const deg = ((((v.lon / D2R) % 360) + 540) % 360) - 180;
        if (deg > b) dir.current = -1;
        else if (deg < a) dir.current = 1;
        const edge = Math.min(deg - a, b - deg);
        const ease = edge > 0 ? 0.25 + 0.75 * Math.min(edge / 25, 1) : 1;
        v.lon += cfg.spin * D2R * k * dir.current * ease;
      } else v.lon += cfg.spin * D2R * k;
    }
    if (group.current) group.current.rotation.set(v.lat, -v.lon, 0, "XYZ");
    dotUniforms.uSize.value = clamp(state.size.width / 230, 1.6, 3.6);
  });

  return (
    <group ref={group}>
      {/* ocean */}
      <mesh>
        <sphereGeometry args={[1, 96, 96]} />
        <shaderMaterial vertexShader={oceanVert} fragmentShader={oceanFrag} uniforms={oceanUniforms} />
      </mesh>
      <Graticule pal={pal} />
      {/* land */}
      <points geometry={dots}>
        <shaderMaterial vertexShader={dotVert} fragmentShader={dotFrag} uniforms={dotUniforms} transparent depthWrite={false} />
      </points>
      {markets
        .filter((m) => m.key !== hub.key)
        .map((m, i) => (
          <Arc key={m.key} from={hub} to={m} index={i} focused={focus === m.key} pal={pal} />
        ))}
      {markets.map((m, i) => {
        const isHub = m.key === hub.key;
        const hi = focus === m.key || isHub;
        const show = cfg.labels !== false && (hi || cfg.labels === "all");
        return <Pin key={m.key} m={m} hub={isHub} focused={focus === m.key} index={i} showLabel={show} pal={pal} />;
      })}
    </group>
  );
}

function Atmosphere({ pal }: { pal: Pal }) {
  const inner = useMemo(() => ({ uColor: { value: new THREE.Color("#12E2F0") }, uPower: { value: 2.4 }, uStrength: { value: 0.75 }, uScale: { value: 1.12 } }), []);
  const outer = useMemo(() => ({ uColor: { value: new THREE.Color("#1A56DB") }, uPower: { value: 1.6 }, uStrength: { value: 0.5 }, uScale: { value: 1.26 } }), []);
  useEffect(() => {
    inner.uColor.value.set(pal.atmoIn);
    inner.uStrength.value = 0.75 * pal.atmoK;
    outer.uColor.value.set(pal.atmoOut);
    outer.uStrength.value = 0.5 * pal.atmoK;
  }, [pal, inner, outer]);
  // On white, adding light does nothing, so a light globe blends its glow normally.
  const blending = pal === PALETTE.light ? THREE.NormalBlending : THREE.AdditiveBlending;
  return (
    <>
      <mesh scale={1.12}>
        <sphereGeometry args={[1, 64, 64]} />
        <shaderMaterial vertexShader={atmoVert} fragmentShader={atmoFrag} uniforms={inner} side={THREE.BackSide} transparent depthWrite={false} blending={blending} />
      </mesh>
      <mesh scale={1.26}>
        <sphereGeometry args={[1, 48, 48]} />
        <shaderMaterial vertexShader={atmoVert} fragmentShader={atmoFrag} uniforms={outer} side={THREE.BackSide} transparent depthWrite={false} blending={blending} />
      </mesh>
    </>
  );
}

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
  const [near, setNear] = useState(false); // mount WebGL only once the globe is close to the viewport
  const [visible, setVisible] = useState(false);
  const [focus, setFocus] = useState<string | null>(config.focus ?? null);
  const [gl] = useState(() => typeof document !== "undefined" && hasWebGL());
  const flyTo = useRef<View | null>(null);
  const dragging = useRef({ dx: 0, dy: 0, active: false, x: 0, y: 0 });
  const cfg = { spin: 0.06, ...config };
  const [light, setLight] = useState(!!config.light);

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
  const pal = light ? PALETTE.light : PALETTE.dark;

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        if (e.isIntersecting) setNear(true);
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
        <Canvas
          frameloop={visible ? "always" : "never"}
          dpr={[1, typeof window !== "undefined" && window.innerWidth < 760 ? 1.5 : 2]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          camera={{ position: [0, 0, 4], fov: 35, near: 0.1, far: 20 }}
        >
          <Atmosphere pal={pal} />
          <Earth cfg={cfg} focus={focus} flyTo={flyTo} dragging={dragging} pal={pal} />
        </Canvas>
      )}
    </div>
  );
}
