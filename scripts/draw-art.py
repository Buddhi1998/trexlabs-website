"""Draws the Sri Lanka travel illustrations and the Trex AI suite icons as SVG files."""
import os, sys

OUT = sys.argv[1]
os.makedirs(f"{OUT}/art", exist_ok=True)
os.makedirs(f"{OUT}/icons", exist_ok=True)


def save(path, w, h, body, defs="", fit="slice"):
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" preserveAspectRatio="xMidYMid {fit}"><defs>{defs}</defs>{body}</svg>'
    open(path, "w").write(svg)


def lg(id, stops, x1=0, y1=0, x2=0, y2=1):
    s = "".join(f'<stop offset="{o}" stop-color="{c}"{f" stop-opacity={chr(34)}{a}{chr(34)}" if a is not None else ""}/>' for o, c, a in stops)
    return f'<linearGradient id="{id}" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}">{s}</linearGradient>'


def rg(id, stops, cx=.5, cy=.5, r=.5):
    s = "".join(f'<stop offset="{o}" stop-color="{c}"{f" stop-opacity={chr(34)}{a}{chr(34)}" if a is not None else ""}/>' for o, c, a in stops)
    return f'<radialGradient id="{id}" cx="{cx}" cy="{cy}" r="{r}">{s}</radialGradient>'


def palm(x, y, s=1, c="#0E2A2A", lean=0):
    """A palm tree silhouette: curved trunk and fronds."""
    tx, ty = x + 18 * s * lean, y - 120 * s
    trunk = f'<path d="M{x-3*s},{y} C{x-2*s},{y-50*s} {tx-8*s},{ty+40*s} {tx-2*s},{ty} L{tx+3*s},{ty} C{tx-2*s},{ty+40*s} {x+4*s},{y-50*s} {x+4*s},{y} Z" fill="{c}"/>'
    fr = ""
    for ang, ln, dy in [(-160, 62, 18), (-125, 58, 26), (-60, 60, 24), (-20, 64, 16), (-95, 40, 20), (180, 50, 22), (10, 50, 26)]:
        import math
        a = math.radians(ang)
        ex, ey = tx + math.cos(a) * ln * s, ty + math.sin(a) * ln * s * .45 + dy * s
        mx, my = tx + math.cos(a) * ln * s * .5, ty + math.sin(a) * ln * s * .5 - 10 * s
        fr += f'<path d="M{tx},{ty} Q{mx},{my} {ex},{ey} Q{mx},{my+9*s} {tx},{ty+4*s} Z" fill="{c}"/>'
    return trunk + fr


def elephant(x, y, s=1, c="#1B1410", flip=False):
    """Side-view elephant silhouette, feet at (x, y)."""
    g = (f'<g transform="translate({x},{y}) scale({-s if flip else s},{s})">'
         f'<path d="M-62,-18 C-66,-50 -50,-74 -14,-76 C14,-78 34,-70 44,-56 C56,-62 72,-58 78,-44 C84,-30 82,-12 80,6 C79,18 74,30 70,36 L66,36 C68,26 70,14 69,4 C66,-6 62,-12 58,-14 L56,0 L52,0 L52,-6 C40,-4 36,-6 30,-10 L28,0 L20,0 L20,-10 C0,-8 -20,-8 -34,-10 L-36,0 L-44,0 L-46,-10 C-52,-10 -56,-10 -58,-12 L-60,0 L-68,0 Z" fill="{c}"/>'
         f'<path d="M44,-56 C38,-44 40,-30 52,-26 C58,-34 58,-48 52,-56 Z" fill="{c}" opacity=".85"/>'
         f'<circle cx="66" cy="-42" r="2.2" fill="#fff" opacity=".35"/>'
         f'<path d="M-62,-18 C-70,-14 -74,-4 -72,6" stroke="{c}" stroke-width="3" fill="none" stroke-linecap="round"/>'
         f'</g>')
    return g


def birds(pts, c="#1B1F3A", o=.6):
    return "".join(f'<path d="M{x-7*k},{y} q{4*k},-4 {7*k},0 q{3*k},-4 {7*k},0" stroke="{c}" stroke-width="{1.6*k}" fill="none" opacity="{o}" stroke-linecap="round"/>' for x, y, k in pts)


# ---------- 1. Sigiriya at sunrise (4:3) ----------
def sigiriya(path, w=400, h=300):
    sx = w / 400
    defs = (lg("sky", [(0, "#2B3A8C", None), (.45, "#F4876B", None), (.8, "#FFD39A", None), (1, "#FFE9C2", None)]) +
            lg("rock", [(0, "#8A4B3C", None), (.55, "#5C2F2A", None), (1, "#3A1E22", None)], 0, 0, 1, 1) +
            lg("mist", [(0, "#FFE1C4", ".0"), (.5, "#FFE1C4", ".75"), (1, "#FFE1C4", ".0")]) +
            rg("sun", [(0, "#FFF6D8", None), (.5, "#FFD27A", ".9"), (1, "#FFB35C", "0")]))
    cx = 200 * sx
    b = f'<rect width="{w}" height="{h}" fill="url(#sky)"/>'
    b += f'<circle cx="{cx+95*sx}" cy="130" r="70" fill="url(#sun)"/><circle cx="{cx+95*sx}" cy="130" r="22" fill="#FFF3CF"/>'
    b += f'<path d="M0,210 C{60*sx},190 {120*sx},200 {180*sx},188 C{250*sx},176 {320*sx},196 {w},184 L{w},{h} L0,{h} Z" fill="#B46A5E" opacity=".55"/>'
    # the rock: steep sides, flat top, a slight overhang
    b += (f'<path d="M{cx-78*sx},232 C{cx-80*sx},200 {cx-74*sx},150 {cx-60*sx},112 C{cx-55*sx},98 {cx-44*sx},92 {cx-30*sx},90 '
          f'L{cx+36*sx},86 C{cx+52*sx},86 {cx+60*sx},96 {cx+64*sx},112 C{cx+72*sx},146 {cx+74*sx},196 {cx+84*sx},232 Z" fill="url(#rock)"/>')
    b += f'<path d="M{cx-60*sx},112 C{cx-50*sx},140 {cx-52*sx},180 {cx-40*sx},230 L{cx-78*sx},232 C{cx-80*sx},200 {cx-74*sx},150 {cx-60*sx},112 Z" fill="#2E161B" opacity=".45"/>'
    b += f'<path d="M{cx-30*sx},90 L{cx+36*sx},86 C{cx+46*sx},86 {cx+52*sx},90 {cx+56*sx},96 L{cx-38*sx},99 Z" fill="#3F6B3A"/>'
    b += f'<path d="M{cx-20*sx},150 h{30*sx}" stroke="#E9B38F" stroke-width="2" opacity=".5"/><path d="M{cx-10*sx},176 h{22*sx}" stroke="#E9B38F" stroke-width="2" opacity=".35"/>'
    b += f'<rect x="0" y="200" width="{w}" height="40" fill="url(#mist)"/>'
    # jungle canopy
    canopy = "".join(f'<circle cx="{x*sx}" cy="{248+((x*37)%17)}" r="{22+((x*13)%12)}" fill="#1F4A3A"/>' for x in range(-10, 420, 26))
    canopy2 = "".join(f'<circle cx="{x*sx+12}" cy="{272+((x*29)%15)}" r="{24+((x*7)%10)}" fill="#123329"/>' for x in range(-10, 420, 30))
    b += canopy + canopy2 + f'<rect y="282" width="{w}" height="{h-282}" fill="#0D2620"/>'
    b += palm(30 * sx, h, 1.0, "#0A1E1A", .3) + palm(372 * sx, h, .85, "#0A1E1A", -.4)
    b += birds([(cx - 120 * sx, 70, 1), (cx - 100 * sx, 82, .8), (cx + 150 * sx, 60, .9)])
    save(path, w, h, b, defs)


# ---------- 2. Yala safari at golden hour ----------
def yala(path, w=400, h=300):
    defs = (lg("sky", [(0, "#F7A440", None), (.6, "#FFD28A", None), (1, "#FFE7B8", None)]) +
            lg("grass", [(0, "#C98B2E", None), (1, "#7A4A1A", None)]) +
            rg("sun", [(0, "#FFF7DF", None), (.4, "#FFE08F", ".9"), (1, "#FFC15C", "0")]))
    b = f'<rect width="{w}" height="{h}" fill="url(#sky)"/>'
    b += f'<circle cx="250" cy="170" r="110" fill="url(#sun)"/><circle cx="250" cy="170" r="40" fill="#FFF1C9"/>'
    b += f'<path d="M0,196 C80,180 150,190 220,182 C300,174 350,188 400,180 L400,300 L0,300 Z" fill="#D98E3A" opacity=".6"/>'
    # acacia-style tree
    b += '<path d="M318,212 C316,180 312,160 300,140 M318,212 C322,182 334,164 352,150" stroke="#3A2414" stroke-width="5" fill="none" stroke-linecap="round"/>'
    b += '<ellipse cx="322" cy="132" rx="62" ry="13" fill="#3A2414"/><ellipse cx="300" cy="124" rx="34" ry="9" fill="#3A2414"/><ellipse cx="350" cy="140" rx="30" ry="8" fill="#3A2414"/>'
    # rock outcrop
    b += '<path d="M20,236 C30,200 70,186 110,194 C140,200 160,220 168,240 Z" fill="#5A3A24"/>'
    b += f'<path d="M0,230 C100,214 200,228 300,216 C340,212 380,220 400,216 L400,300 L0,300 Z" fill="url(#grass)"/>'
    b += elephant(214, 250, .9, "#24170F") + elephant(150, 254, .55, "#24170F")
    # tall grass blades
    blades = "".join(f'<path d="M{x},300 q{2+(x%5)},-{18+(x*7)%22} {4+(x%3)},-{26+(x*11)%24}" stroke="#5A3612" stroke-width="2" fill="none"/>' for x in range(0, 400, 7))
    b += blades + birds([(90, 92, 1), (112, 104, .8), (130, 88, .7)], "#5A3612", .7)
    save(path, w, h, b, defs)


# ---------- 3. Kandy: Temple of the Tooth by the lake, tea hills ----------
def kandy(path, w=400, h=300):
    defs = (lg("sky", [(0, "#7FB7E8", None), (.7, "#CFE6F7", None), (1, "#F2F8FC", None)]) +
            lg("lake", [(0, "#5E9EC9", None), (1, "#2E6E9A", None)]) +
            lg("hill", [(0, "#3E8F5A", None), (1, "#1F5E3A", None)]))
    b = f'<rect width="{w}" height="{h}" fill="url(#sky)"/>'
    b += '<path d="M0,140 C60,110 120,120 170,104 C230,86 300,112 400,96 L400,200 L0,200 Z" fill="#7FA9A0" opacity=".7"/>'
    b += '<path d="M0,160 C80,138 150,150 220,136 C290,124 340,140 400,130 L400,200 L0,200 Z" fill="url(#hill)"/>'
    # tea rows on the hill
    b += "".join(f'<path d="M{-20+i*8},{200-i*2} C{60+i*6},{170-i*3} {180+i*4},{186-i*3} {420},{150-i*2}" stroke="#2F7A48" stroke-width="2.4" fill="none" opacity=".55"/>' for i in range(0, 8))
    # temple: white wings, red tiled roofs, octagon tower
    b += '<rect x="96" y="176" width="210" height="26" fill="#F7F3EA"/>'
    b += '<path d="M90,178 L120,160 L282,160 L312,178 Z" fill="#B5462E"/>'
    b += "".join(f'<rect x="{106+i*16}" y="184" width="7" height="12" rx="3" fill="#C9BFAE"/>' for i in range(12))
    b += '<rect x="176" y="150" width="50" height="52" fill="#FBF8F1"/>'
    b += '<path d="M168,152 L180,136 L222,136 L234,152 Z" fill="#A63D28"/><path d="M182,136 L190,124 L212,124 L220,136 Z" fill="#B5462E"/><path d="M193,124 L201,112 L209,124 Z" fill="#C9A646"/>'
    b += "".join(f'<rect x="{182+i*12}" y="160" width="6" height="12" rx="3" fill="#CBBFA9"/>' for i in range(4))
    b += '<rect x="90" y="200" width="222" height="6" fill="#E8E1D2"/>'
    # lake and reflection
    b += '<rect y="206" width="400" height="94" fill="url(#lake)"/>'
    b += '<rect x="100" y="212" width="200" height="16" fill="#F7F3EA" opacity=".28"/><rect x="178" y="226" width="46" height="22" fill="#F7F3EA" opacity=".2"/>'
    b += "".join(f'<path d="M{x},{232+(x%4)*12} h{30+(x%3)*14}" stroke="#BFE0F5" stroke-width="2" opacity=".5" stroke-linecap="round"/>' for x in range(10, 400, 46))
    b += palm(28, 300, .9, "#16352A", .2) + palm(372, 300, 1.0, "#16352A", -.3)
    save(path, w, h, b, defs)


# ---------- 4. Sigiriya wide (hero) ----------
def sigiriya_wide(path):
    sigiriya(path, 800, 300)


# ---------- 5. Ocean view room (south coast) ----------
def ocean_room(path, w=400, h=300):
    defs = (lg("sky", [(0, "#5DB8E8", None), (1, "#BFE8F7", None)]) + lg("sea", [(0, "#1E9CC8", None), (1, "#0B5E8A", None)]) +
            lg("floor", [(0, "#E8D7BE", None), (1, "#C9AE8A", None)]))
    b = f'<rect width="{w}" height="{h}" fill="url(#sky)"/>'
    b += '<circle cx="300" cy="70" r="24" fill="#FFF3C4"/>'
    b += '<rect y="150" width="400" height="80" fill="url(#sea)"/>'
    b += "".join(f'<path d="M{x},{162+(x%5)*12} h{24+(x%4)*10}" stroke="#E6F7FF" stroke-width="2" opacity=".55" stroke-linecap="round"/>' for x in range(8, 400, 38))
    b += '<path d="M0,214 C80,206 160,216 240,208 C300,202 360,210 400,206 L400,236 L0,236 Z" fill="#F3E2BF"/>'
    # room frame, curtains, bed edge, railing
    b += '<rect x="0" y="0" width="40" height="300" fill="#F3EEE6"/><rect x="360" y="0" width="40" height="300" fill="#F3EEE6"/><rect width="400" height="22" fill="#F3EEE6"/>'
    b += '<path d="M40,22 C58,120 50,220 64,300 L40,300 Z" fill="#E7DCCB"/><path d="M360,22 C342,120 350,220 336,300 L360,300 Z" fill="#E7DCCB"/>'
    b += '<rect x="40" y="236" width="320" height="64" fill="url(#floor)"/>'
    b += "".join(f'<rect x="{56+i*24}" y="196" width="3" height="42" fill="#FFFFFF" opacity=".9"/>' for i in range(13))
    b += '<rect x="48" y="194" width="304" height="5" rx="2" fill="#FFFFFF"/>'
    b += '<rect x="70" y="256" width="150" height="44" rx="8" fill="#FFFFFF"/><rect x="70" y="250" width="150" height="14" rx="6" fill="#F4EFE7"/><rect x="84" y="244" width="40" height="14" rx="6" fill="#DDE9F2"/>'
    b += palm(372, 236, .7, "#1E4A3A", -.6)
    save(path, w, h, b, defs)


# ---------- 6. Garden villa with private pool ----------
def villa(path, w=400, h=300):
    defs = lg("sky", [(0, "#7CC6F0", None), (1, "#DDF2FB", None)]) + lg("pool", [(0, "#48D1E6", None), (1, "#1497C2", None)])
    b = f'<rect width="{w}" height="{h}" fill="url(#sky)"/>'
    b += '<path d="M0,150 C80,130 160,144 240,130 C310,118 360,132 400,126 L400,300 L0,300 Z" fill="#5FA86E"/>'
    b += '<rect x="120" y="96" width="200" height="86" fill="#FBF8F2"/><rect x="108" y="88" width="224" height="12" rx="3" fill="#E9E2D4"/>'
    b += '<rect x="140" y="116" width="56" height="66" fill="#3E5F7A" opacity=".85"/><rect x="210" y="116" width="90" height="40" fill="#3E5F7A" opacity=".85"/>'
    b += '<path d="M140,116 l56,66 M210,116 l40,40" stroke="#9EC3DD" stroke-width="2" opacity=".5"/>'
    b += '<rect x="0" y="182" width="400" height="118" fill="#E7DCC6"/>'
    b += '<path d="M60,200 L340,200 L372,282 L28,282 Z" fill="url(#pool)"/>'
    b += "".join(f'<path d="M{90+i*34},{220+(i%3)*18} q10,-5 20,0 q10,5 20,0" stroke="#E8FCFF" stroke-width="2.4" fill="none" opacity=".7"/>' for i in range(7))
    b += '<rect x="250" y="160" width="40" height="8" rx="4" fill="#FFFFFF"/><rect x="250" y="168" width="4" height="14" fill="#C9BBA2"/><rect x="286" y="168" width="4" height="14" fill="#C9BBA2"/>'
    b += palm(40, 300, 1.05, "#1C4A35", .3) + palm(368, 300, .95, "#1C4A35", -.35) + palm(96, 190, .55, "#2C6A46", .1)
    save(path, w, h, b, defs)


# ---------- 7. Pinnawala elephants bathing (wide card) ----------
def pinnawala(path, w=600, h=240):
    defs = lg("sky", [(0, "#9AD3EC", None), (1, "#E4F4F8", None)]) + lg("river", [(0, "#6BB4C9", None), (1, "#2F7F96", None)])
    b = f'<rect width="{w}" height="{h}" fill="url(#sky)"/>'
    b += '<path d="M0,110 C100,86 200,100 300,86 C400,72 500,94 600,84 L600,160 L0,160 Z" fill="#3F8A55"/>'
    b += '<path d="M0,132 C120,118 240,128 360,116 C460,108 540,120 600,114 L600,170 L0,170 Z" fill="#2B6B42"/>'
    b += '<rect y="150" width="600" height="90" fill="url(#river)"/>'
    b += "".join(f'<path d="M{x},{172+(x%4)*14} h{30+(x%3)*16}" stroke="#D8F1F7" stroke-width="2" opacity=".55" stroke-linecap="round"/>' for x in range(10, 600, 44))
    b += f'<g opacity=".95">{elephant(250, 196, .8, "#3A2F2C")}</g>' + f'<g>{elephant(380, 206, .62, "#4A3C37", True)}</g>'
    b += '<path d="M190,184 C230,178 300,178 330,186 C300,196 230,196 190,184 Z" fill="#2F7F96"/>'
    b += '<path d="M330,196 C360,190 410,190 440,198 C410,206 360,206 330,196 Z" fill="#2F7F96"/>'
    b += palm(40, 160, 1.0, "#1E4A33", .3) + palm(560, 160, 1.1, "#1E4A33", -.3) + palm(110, 150, .6, "#24573C", 0)
    save(path, w, h, b, defs)


sigiriya(f"{OUT}/art/lk-sigiriya.svg")
yala(f"{OUT}/art/lk-yala-safari.svg")
kandy(f"{OUT}/art/lk-kandy-temple.svg")
sigiriya_wide(f"{OUT}/art/lk-sigiriya-wide.svg")
ocean_room(f"{OUT}/art/lk-ocean-room.svg")
villa(f"{OUT}/art/lk-garden-villa.svg")
pinnawala(f"{OUT}/art/lk-pinnawala.svg")


# ---------- Trex AI suite icons: glossy, layered, 3D-feel ----------
PAL = {
    "blue": ("#3D8BFF", "#1A56DB", "#0B3AA8", "#9CC4FF"),
    "cyan": ("#5CF0FF", "#12C8F0", "#0A8FC2", "#C9FBFF"),
    "coral": ("#FFB27A", "#FF6B4A", "#D8432A", "#FFD7BF"),
}


def icon(path, pal, glyph):
    hi, mid, lo, tint = PAL[pal]
    defs = (lg("bg", [(0, hi, None), (.55, mid, None), (1, lo, None)], 0, 0, 1, 1) +
            lg("gl", [(0, "#FFFFFF", ".55"), (1, "#FFFFFF", "0")]) +
            lg("wf", [(0, "#FFFFFF", None), (1, tint, None)]) +
            '<filter id="sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#000" flood-opacity=".28"/></filter>')
    b = ('<rect x="4" y="6" width="88" height="88" rx="26" fill="#000" opacity=".18"/>'
         '<rect x="4" y="2" width="88" height="88" rx="26" fill="url(#bg)"/>'
         '<rect x="4.75" y="2.75" width="86.5" height="86.5" rx="25.25" fill="none" stroke="#FFFFFF" stroke-opacity=".35" stroke-width="1.5"/>'
         '<path d="M30,2.5 h36 a26,26 0 0 1 25.5,22 C70,36 30,38 4.5,30 V28 a26,26 0 0 1 25.5,-25.5 Z" fill="url(#gl)"/>'
         f'<g filter="url(#sh)">{glyph(lo, tint)}</g>')
    save(path, 96, 96, b, defs, "meet")


def g_assist(lo, tint):
    return ('<path d="M24,30 h48 a8,8 0 0 1 8,8 v24 a8,8 0 0 1 -8,8 H44 l-12,10 v-10 h-8 a8,8 0 0 1 -8,-8 V38 a8,8 0 0 1 8,-8 Z" fill="url(#wf)"/>'
            f'<circle cx="38" cy="50" r="5" fill="{lo}"/><circle cx="58" cy="50" r="5" fill="{lo}"/>'
            f'<path d="M40,60 q8,5 16,0" stroke="{lo}" stroke-width="3" fill="none" stroke-linecap="round"/>'
            '<path d="M48,22 v8" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="48" cy="20" r="4" fill="#fff"/>')


def g_gen(lo, tint):
    return ('<path d="M44,22 C46,38 50,42 66,44 C50,46 46,50 44,66 C42,50 38,46 22,44 C38,42 42,38 44,22 Z" fill="url(#wf)"/>'
            '<path d="M68,54 C69,62 71,64 78,65 C71,66 69,68 68,76 C67,68 65,66 58,65 C65,64 67,62 68,54 Z" fill="#fff"/>'
            '<path d="M70,20 C70.6,25 72,26 76,26.5 C72,27 70.6,28.5 70,33 C69.4,28.5 68,27 64,26.5 C68,26 69.4,25 70,20 Z" fill="#fff" opacity=".85"/>')


def g_flow(lo, tint):
    return (f'<path d="M32,32 C50,32 46,58 64,58" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>'
            f'<path d="M32,32 C32,52 40,66 48,70" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>'
            '<rect x="18" y="20" width="26" height="24" rx="8" fill="url(#wf)"/>'
            '<rect x="56" y="46" width="24" height="24" rx="8" fill="url(#wf)"/>'
            '<circle cx="48" cy="72" r="9" fill="url(#wf)"/>'
            f'<path d="M25,32 h12 M63,58 h10" stroke="{lo}" stroke-width="3.5" stroke-linecap="round"/>')


def g_insight(lo, tint):
    return ('<rect x="22" y="56" width="11" height="18" rx="3.5" fill="url(#wf)" opacity=".85"/>'
            '<rect x="38" y="46" width="11" height="28" rx="3.5" fill="url(#wf)" opacity=".9"/>'
            '<rect x="54" y="36" width="11" height="38" rx="3.5" fill="url(#wf)"/>'
            '<path d="M22,46 L40,34 L54,40 L74,22" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
            '<path d="M64,20 H76 V32" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')


def g_vision(lo, tint):
    return ('<path d="M18,48 C26,34 36,28 48,28 C60,28 70,34 78,48 C70,62 60,68 48,68 C36,68 26,62 18,48 Z" fill="url(#wf)"/>'
            f'<circle cx="48" cy="48" r="13" fill="{lo}"/><circle cx="48" cy="48" r="6" fill="#0A1430"/><circle cx="52" cy="44" r="3" fill="#fff"/>'
            '<path d="M18,28 v-8 h8 M78,28 v-8 h-8 M18,68 v8 h8 M78,68 v8 h-8" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')


def g_connect(lo, tint):
    return ('<path d="M48,48 L26,30 M48,48 L72,32 M48,48 L48,74" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".9"/>'
            '<circle cx="48" cy="48" r="13" fill="url(#wf)"/>'
            f'<circle cx="48" cy="48" r="5" fill="{lo}"/>'
            '<circle cx="24" cy="28" r="8" fill="url(#wf)"/><circle cx="74" cy="30" r="8" fill="url(#wf)"/><circle cx="48" cy="76" r="8" fill="url(#wf)"/>')


icon(f"{OUT}/icons/trex-assist.svg", "blue", g_assist)
icon(f"{OUT}/icons/trex-gen.svg", "cyan", g_gen)
icon(f"{OUT}/icons/trex-flow.svg", "coral", g_flow)
icon(f"{OUT}/icons/trex-insight.svg", "blue", g_insight)
icon(f"{OUT}/icons/trex-vision.svg", "cyan", g_vision)
icon(f"{OUT}/icons/trex-connect.svg", "coral", g_connect)
print("done")
