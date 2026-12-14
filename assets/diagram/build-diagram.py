#!/usr/bin/env python3
"""Rebuild the hero's isometric platform drawing in index.html.

Run from the repo root:  python3 assets/diagram/build-diagram.py

Writes static SVG between <!-- diagram:begin --> and <!-- diagram:end -->.
The page never runs this; it is the editable source for coordinates that are
miserable to change by hand. Styling lives in css/site.css (.pl-*, .node--*,
.sync, .signal, .packet, .pulse, .dg-label ...); layer isolation keys off the l-* classes, and
the part--* classes say which plate a group travels with when the page scrolls
or the pointer moves the drawing.

Iso projection: plan (x, y) at height z -> screen (OX + (x-y)*C, OY + (x+y)*S - z).
"""
import pathlib
import re

C, S = 0.866, 0.5
OX, OY = 400, 400


def P(x, y, z=0):
    return (OX + (x - y) * C, OY + (x + y) * S - z)


def fmt(pts):
    return " ".join(f"{a:.1f},{b:.1f}" for a, b in pts)


def rhombus(h, z):
    return [P(-h, -h, z), P(h, -h, z), P(h, h, z), P(-h, h, z)]


def plate(h, z, t, cls):
    top = rhombus(h, z)
    # Prism silhouette = top face unioned with itself shifted down by t.
    l, f, r = top[3], top[2], top[1]
    side = [l, f, r, (r[0], r[1] + t), (f[0], f[1] + t), (l[0], l[1] + t)]
    return (f'<polygon class="{cls}-side" points="{fmt(side)}"/>'
            f'<polygon class="{cls}-top" points="{fmt(top)}"/>')


def iso_group(z):
    """Group whose children draw in plan coordinates on the plane at height z."""
    return f'<g transform="matrix({C} {S} {-C} {S} {OX} {OY - z})">'


out = []
w = out.append

# ---- Cloud: AWS base plate, split into availability zones -----------------
w('<g class="layer l-base part part--aws" style="--i:0">')
w(plate(170, 0, 14, "pl-base"))
w(iso_group(0))
for x in (-57, 57):
    w(f'<line class="az" x1="{x}" y1="-170" x2="{x}" y2="170"/>')
w('</g>')
w('</g>')
# projection guides from cluster corners down to the base plane; their own group,
# because they stretch to keep both ends attached when the plates move apart
w('<g class="layer l-base part part--guides" style="--i:0">')
for cx, cy in ((-130, 130), (130, -130), (130, 130)):
    (a, b), (c, d) = P(cx, cy, 130), P(cx, cy, 0)
    w(f'<line class="guide" x1="{a:.1f}" y1="{b + 10:.1f}" x2="{c:.1f}" y2="{d:.1f}"/>')
w('</g>')

# ---- Data: the managed Aurora layer on the base plate (sized by measurement,
# so it lights up under Cost too) ------------------------------------------
w('<g class="layer l-base l-cost part part--aws" style="--i:1">')
for x, y in ((40, 150), (100, 150), (150, 100), (150, 40)):
    X, Y = P(x, y, 0)
    w(f'<use class="db" href="#db" x="{X:.1f}" y="{Y:.1f}"/>')
w('</g>')

# ---- Security perimeter around the cluster plane (drawn under it) ---------
w('<g class="layer l-sec part part--k8s" style="--i:3">')
w(f'<polygon class="perimeter" points="{fmt(rhombus(152, 124))}"/>')
w('</g>')

# ---- Kubernetes: cluster plate -------------------------------------------
w('<g class="layer l-base part part--k8s" style="--i:2">')
w(plate(130, 130, 10, "pl-k8s"))
w('</g>')

# ---- Delivery: Git -> ArgoCD sync onto the cluster plane -------------------
gx, gy = -300, 40
w('<g class="layer l-del part part--git" style="--i:9">')
sync = (f'M{P(gx + 22, gy, 130)[0]:.1f},{P(gx + 22, gy, 130)[1]:.1f} '
        f'L{P(-146, gy, 130)[0]:.1f},{P(-146, gy, 130)[1]:.1f}')
w(f'<path class="sync" d="{sync}"/>')
# The one change that ships on load: a short dash that runs the same path once.
# pathLength makes its length a share of the path, whatever the path measures.
w(f'<path class="packet" pathLength="1" d="{sync}"/>')
w(f'<polygon class="sync-head" points="{fmt([P(-126, gy, 130), P(-146, gy - 10, 130), P(-146, gy + 10, 130)])}"/>')
w('</g>')

# ---- Nodes: cubes on the cluster plate, sorted back to front ---------------
coords = [-95, -57, -19, 19, 57, 95]
nodes = [(x, y) for x in coords for y in coords if x + y > -150]
nodes.sort(key=lambda p: (p[0] + p[1], p[0]))
w('<g class="nodes part part--nodes">')
for i, (x, y) in enumerate(nodes):
    X, Y = P(x, y, 130)
    ondemand = y >= 57 and x >= -19
    cls = "layer l-base node node--od" if ondemand else "layer l-base l-cost node node--spot"
    w(f'<use class="{cls}" href="#cube" x="{X:.1f}" y="{Y:.1f}" style="--i:{3 + i * 0.18:.2f}"/>')
w('</g>')

# ---- Observability: eBPF signals rising to a floating telemetry plate ------
# The signals are their own group for the same reason as the guides.
w('<g class="layer l-obs part part--signals" style="--i:10">')
for k, (x, y) in enumerate(((-19, -57), (19, -19), (-57, 19), (57, -57), (19, 57))):
    (a, b), (c, d) = P(x, y, 130 + 18), P(x, y, 300)
    w(f'<line class="signal" x1="{a:.1f}" y1="{b:.1f}" x2="{c:.1f}" y2="{d:.1f}"/>')
    # its pulse on load, a path so that pathLength holds in every browser
    w(f'<path class="pulse" pathLength="1" style="--k:{k}" d="M{a:.1f},{b:.1f} L{c:.1f},{d:.1f}"/>')
w('</g>')
w('<g class="layer l-obs part part--obs" style="--i:10">')
w(plate(85, 300, 8, "pl-obs"))
w(iso_group(300))
# metrics: a sparkline
w('<path class="trace-line" pathLength="1" d="M-68,-60 L-48,-66 -30,-52 -12,-70 8,-58 28,-74 48,-62 68,-68"/>')
# logs: a column of rows
for i, ln in enumerate((96, 70, 118, 84, 104)):
    w(f'<rect class="trace-log" x="{-68}" y="{-34 + i * 11}" width="{ln * 0.62:.0f}" height="5" rx="2.5"/>')
# traces: a span waterfall
for i, (s, ln) in enumerate(((0, 120), (14, 64), (30, 40), (52, 58))):
    w(f'<rect class="trace-span" x="{-68 + s}" y="{30 + i * 11}" width="{ln}" height="6" rx="3"/>')
w('</g>')
w('</g>')

# ---- Git repository block (on top of the sync path) -----------------------
w('<g class="layer l-del part part--git" style="--i:9">')
top = [P(gx - 22, gy - 22, 170), P(gx + 22, gy - 22, 170), P(gx + 22, gy + 22, 170), P(gx - 22, gy + 22, 170)]
l, f, r = top[3], top[2], top[1]
side = [l, f, r, (r[0], r[1] + 40), (f[0], f[1] + 40), (l[0], l[1] + 40)]
w(f'<polygon class="git-side" points="{fmt(side)}"/><polygon class="git-top" points="{fmt(top)}"/>')
# branch glyph on the top face
w(iso_group(170))
w(f'<g transform="translate({gx} {gy})"><path class="git-glyph" d="M-10,-10 L10,-10 M-10,-10 L-10,10 M-10,0 L4,0"/>'
  f'<circle class="git-dot" cx="-10" cy="-10" r="3.2"/><circle class="git-dot" cx="10" cy="-10" r="3.2"/>'
  f'<circle class="git-dot" cx="-10" cy="10" r="3.2"/><circle class="git-dot" cx="4" cy="0" r="3.2"/></g>')
w('</g>')
w('</g>')

# ---- Security shield at the front corner of the perimeter -----------------
sx, sy = P(152, 152, 124)
w('<g class="layer l-sec part part--k8s" style="--i:4">')
w(f'<path class="shield" transform="translate({sx:.1f} {sy + 4:.1f})" '
  'd="M0,-15 L12,-10 L12,0 C12,8 6,13 0,16 C-6,13 -12,8 -12,0 L-12,-10 Z"/>')
w(f'<path class="shield-tick" transform="translate({sx:.1f} {sy + 4:.1f})" d="M-5,0 L-1,4 L6,-4"/>')
w('</g>')

# ---- Labels (hidden at narrow widths; the legend carries the same text) ----
def label(x, y, text, cls, anchor="start"):
    w(f'<text class="dg-label {cls}" x="{x:.0f}" y="{y:.0f}" text-anchor="{anchor}">{text}</text>')


def labels(layer, part):
    """Open a label group that travels with its plate."""
    w(f'<g class="layer l-{layer} part part--{part}" style="--i:11" aria-hidden="true">')


labels("base", "aws")
label(40, 468, "AWS, multi-AZ", "lb-base")
label(560, 548, "Aurora data layer", "lb-base")
w('</g>')
labels("base", "k8s")
label(640, 320, "EKS clusters", "lb-base")
w('</g>')
ox_, oy_ = P(85, -85, 300)
labels("obs", "obs")
label(ox_ + 8, oy_ + 6, "~2 TB/day telemetry", "lb-obs")
w('</g>')
gxs, gys = P(gx - 22, gy + 22, 170)
labels("del", "git")
label(gxs + 30, gys - 58, "Git to ArgoCD", "lb-del", "middle")
w('</g>')
labels("sec", "k8s")
label(sx + 22, sy + 10, "WAF, OIDC, Falco", "lb-sec")
w('</g>')
labels("cost", "nodes")
w('<text class="dg-label lb-cost" x="162" y="318" text-anchor="end">Spot and on-demand<tspan x="162" dy="19">node pools</tspan></text>')
w('</g>')

svg = "\n".join(out)
defs = ('<defs><symbol id="cube" overflow="visible">'
        '<polygon class="cube-l" points="-19.1,-18 0,-7 0,11 -19.1,0"/>'
        '<polygon class="cube-r" points="0,-7 19.1,-18 19.1,0 0,11"/>'
        '<polygon class="cube-t" points="0,-29 19.1,-18 0,-7 -19.1,-18"/>'
        '</symbol><symbol id="db" overflow="visible">'
        '<path class="db-s" d="M-16,-26 V0 A16 9.2 0 0 0 16,0 V-26 Z"/>'
        '<path class="db-b" d="M-16,-13 A16 9.2 0 0 0 16,-13"/>'
        '<ellipse class="db-t" cx="0" cy="-26" rx="16" ry="9.2"/>'
        '</symbol></defs>')
hero = f"<!-- diagram:begin -->\n{defs}\n{svg}\n<!-- diagram:end -->"


# ===========================================================================
# Story drawings: one small scene per Selected-work card, on a 360 x 200 night
# tile (the page's viewBox adds a margin around it), written between <!-- vg:NAME:begin --> and <!-- vg:NAME:end -->.
# Same projection, own origin. Colour comes from classes (css/site.css, .vg):
# c-hue is the card's layer, c-base the cloud layer, c-mute neutral. Every
# count drawn here is one the card states (16 services, 4 clusters, 15 days,
# 3 dashboards); everything else is depiction, not data.
# ===========================================================================
class Scene:
    def __init__(self, ox, oy):
        self.ox, self.oy, self.out = ox, oy, []

    def P(self, x, y, z=0):
        return (self.ox + (x - y) * C, self.oy + (x + y) * S - z)

    def w(self, s):
        self.out.append(s)

    def box(self, x0, y0, x1, y1, z0, z1, cls):
        P = self.P
        t = [P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1)]
        l = [P(x0, y1, z1), P(x1, y1, z1), P(x1, y1, z0), P(x0, y1, z0)]
        r = [P(x1, y0, z1), P(x1, y1, z1), P(x1, y1, z0), P(x1, y0, z0)]
        self.w(f'<g class="{cls}"><polygon class="f-l" points="{fmt(l)}"/>'
               f'<polygon class="f-r" points="{fmt(r)}"/><polygon class="f-t" points="{fmt(t)}"/></g>')

    def cube(self, x, y, z, h, cls, tall=None):
        self.box(x - h, y - h, x + h, y + h, z, z + (tall or 2 * h), cls)

    def plate(self, x0, y0, x1, y1, z=0, t=6, cls="vg-plate"):
        self.box(x0, y0, x1, y1, z - t, z, cls)

    def flat(self, pts, z, cls):
        self.w(f'<polygon class="{cls}" points="{fmt([self.P(x, y, z) for x, y in pts])}"/>')

    def path(self, pts, cls, head=True):
        """A dashed flow through plan points (x, y, z), arrowhead at the end."""
        scr = [self.P(*q) for q in pts]
        self.w(f'<polyline class="{cls}" points="{fmt(scr)}"/>')
        if head:
            self.head(scr[-2], scr[-1])

    def curve(self, a, b, lift, cls):
        """A dashed arc between two plan points, bowed up by lift px."""
        A, B = self.P(*a), self.P(*b)
        c = ((A[0] + B[0]) / 2, min(A[1], B[1]) - lift)
        self.w(f'<path class="{cls}" d="M{A[0]:.1f},{A[1]:.1f} Q{c[0]:.1f},{c[1]:.1f} {B[0]:.1f},{B[1]:.1f}"/>')
        self.head(c, B)

    def head(self, a, b, ln=9, wd=4.5):
        dx, dy = b[0] - a[0], b[1] - a[1]
        d = (dx * dx + dy * dy) ** 0.5
        ux, uy = dx / d, dy / d
        pts = [b, (b[0] - ux * ln - uy * wd, b[1] - uy * ln + ux * wd),
               (b[0] - ux * ln + uy * wd, b[1] - uy * ln - ux * wd)]
        self.w(f'<polygon class="vg-head" points="{fmt(pts)}"/>')

    def cyl(self, x, y, z, r, h, cls):
        X, Y = self.P(x, y, z)
        rx, ry = r * 1.2247, r * 0.7071
        self.w(f'<g class="{cls}"><path class="f-l" d="M{X - rx:.1f},{Y - h:.1f} V{Y:.1f} '
               f'A{rx:.1f} {ry:.1f} 0 0 0 {X + rx:.1f},{Y:.1f} V{Y - h:.1f} Z"/>'
               f'<ellipse class="f-t" cx="{X:.1f}" cy="{Y - h:.1f}" rx="{rx:.1f}" ry="{ry:.1f}"/></g>')

    def text(self, x, y, s, cls="", anchor="start"):
        self.w(f'<text class="vg-label {cls}" x="{x:.0f}" y="{y:.0f}" text-anchor="{anchor}">{s}</text>')

    def on_z(self, z):
        """Open a group whose children draw in plan (x, y) on the plane at z."""
        self.w(f'<g transform="matrix({C} {S} {-C} {S} {self.ox:.1f} {self.oy - z:.1f})">')

    def on_x(self, x):
        """Open a group drawing (y, z) on the wall at plan x; +z is up."""
        self.w(f'<g transform="matrix({-C} {S} 0 -1 {self.ox + x * C:.1f} {self.oy + x * S:.1f})">')

    def on_y(self, y):
        """Open a group drawing (x, z) on the wall at plan y; +z is up."""
        self.w(f'<g transform="matrix({C} {S} 0 -1 {self.ox - y * C:.1f} {self.oy + y * S:.1f})">')

    def end(self):
        self.w("</g>")

    def svg(self):
        return "\n".join(self.out)


def release():
    """Freeze on main, promote to the sixteen production services; patch and
    rollback both return to the frozen release."""
    g = Scene(168, 112)
    g.plate(-26, 62, 26, 114)                                 # main
    for y in (100, 86, 72):
        g.cube(0, y, 0, 4, "c-mute", 8)
    g.plate(-22, -22, 22, 22)                                 # frozen release
    g.cube(0, 0, 0, 11, "c-hue", 30)
    g.plate(-30, -122, 30, -62)                               # production
    for x in (-19, -6, 7, 20):
        for y in (-111, -98, -85, -72):
            g.cube(x, y, 0, 4.2, "c-hue", 9)
    g.plate(52, -8, 76, 16)                                   # hotfix
    g.cube(64, 4, 0, 4, "c-mute", 8)
    g.path([(0, 58, 2), (0, 28, 2)], "vg-flow")
    g.path([(0, -26, 2), (0, -58, 2)], "vg-flow")
    g.path([(48, 4, 2), (15, 4, 2)], "vg-flow")
    g.curve((-6, -92, 20), (-6, -10, 36), 34, "vg-flow")
    g.text(30, 150, "main", "vg-label--mute")
    g.text(112, 104, "freeze", "", "end")
    g.text(230, 108, "promote")
    g.text(254, 150, "patch")
    g.text(224, 22, "rollback", "", "middle")
    g.text(348, 32, "16 services", "vg-label--hue", "end")
    return g.svg()


def sizing():
    """Fifteen days of I/O under the I/O-Optimized break-even line, beside the
    four Aurora clusters that moved to Standard storage."""
    g = Scene(112, 146)
    g.plate(-12, -140, 12, 44)                                # the chart's floor
    for i in range(15):
        y = 32 - i * 11.6
        h = 20 + 9 * ((i * 7) % 5) / 4
        g.box(-4, y - 7, 4, y, 0, h, "c-hue")
    a, b = g.P(0, 44, 46), g.P(0, -140, 46)
    g.w(f'<line class="vg-rule" x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}"/>')
    g.plate(40, -84, 96, -28)                                 # the clusters
    for x, y in ((54, -70), (82, -70), (54, -42), (82, -42)):
        g.cyl(x, y, 0, 11, 20, "c-base")
    g.text(b[0] + 6, b[1] + 5, "break-even", "vg-label--mute")
    g.text(16, 192, "15 days of I/O", "vg-label--hue")
    g.text(348, 172, "4 clusters", "vg-label--base", "end")
    g.text(348, 190, "Standard storage", "vg-label--mute", "end")
    return g.svg()


def edge():
    """Traffic through CloudFront and AWS WAF to the platform; the managed
    rules reviewed rule by rule, vetted ones filled, do-not-enable outlined."""
    g = Scene(182, 100)
    g.plate(-150, -28, -104, 18)                              # CloudFront
    for x, y in ((-138, -16), (-116, -16), (-138, 6), (-116, 6)):
        g.cube(x, y, 0, 4, "c-mute", 7)
    g.plate(30, -44, 120, 46)                                 # the platform
    for x in (48, 74, 100):
        for y in (-26, 0, 26):
            g.cube(x, y, 0, 7, "c-base", 14)
    g.path([(-100, -5, 4), (-26, -5, 4)], "vg-flow", head=False)
    g.path([(-2, -5, 4), (26, -5, 4)], "vg-flow")
    g.box(-24, -48, -12, 40, 0, 58, "vg-wall")                # AWS WAF
    g.on_x(-12)
    for i, (y, z) in enumerate((y, z) for z in (34, 10) for y in (-40, -12, 16)):
        cls = "vg-rule-on" if i not in (2, 4) else "vg-rule-off"
        g.w(f'<rect class="{cls}" x="{y}" y="{z}" width="22" height="16" rx="2"/>')
    g.end()
    g.text(16, 104, "CloudFront", "vg-label--mute")
    g.text(228, 30, "AWS WAF", "vg-label--hue")
    g.text(228, 48, "Per-rule review")
    return g.svg()


def dashboards():
    """Three dashboards rebuilt: an overview row above the drill-downs."""
    g = Scene(112, 136)
    names = ("Dependencies", "Kubernetes", "Golden Signals")
    for k, name in enumerate(names):
        z = k * 40
        g.plate(-58, -40, 58, 40, z, 4, "vg-plate vg-plate--hue")
        g.on_z(z)
        for i in range(3):
            g.w(f'<rect class="vg-tile" x="{-50 + i * 34}" y="-33" width="30" height="16" rx="2"/>')
        for i in range(3):
            for j in range(2):
                x, y = -50 + i * 34, -10 + j * 22
                g.w(f'<rect class="vg-panel" x="{x}" y="{y}" width="30" height="18" rx="2"/>')
                g.w(f'<polyline class="vg-spark" points="{x + 4},{y + 13} {x + 11},{y + 8} {x + 18},{y + 11} {x + 26},{y + 4}"/>')
        g.end()
        rx, ry = g.P(58, -40, z)
        g.text(rx + 12, ry + 6, name, "vg-label--hue" if k == 2 else "vg-label--mute")
    return g.svg()


def waves():
    """Identity and secret resources arrive in ordered sync waves; the
    migration job runs as a Sync hook; the workload keeps running."""
    g = Scene(150, 140)
    for y, z in ((70, 0), (30, 14), (-10, 28)):
        g.plate(-16, y - 14, 16, y + 14, z, 6)
        g.cube(0, y, z, 6, "c-hue", 9)
    g.plate(-35, -110, 35, -40, 42, 6, "vg-plate vg-plate--base")   # workload
    for x in (-20, 0, 20):
        for y in (-95, -75, -55):
            g.cube(x, y, 42, 5.5, "c-base", 11)
    g.path([(-24, 88, 4), (-24, 50, 18), (-24, 10, 32), (-24, -34, 46)], "vg-flow")
    g.plate(46, -24, 78, 8)                                   # Sync hook
    g.cube(62, -8, 0, 8, "c-hue", 16)
    g.text(16, 30, "sync waves", "vg-label--hue")
    g.text(16, 48, "identity, secrets", "vg-label--mute")
    g.text(348, 124, "workload", "", "end")
    g.text(348, 142, "keeps running", "vg-label--mute", "end")
    g.text(348, 174, "Sync hook", "vg-label--hue", "end")
    g.text(348, 192, "migration", "vg-label--mute", "end")
    return g.svg()


def capacity():
    """A drain evicts one or two pods of a service at a time (maxUnavailable),
    and each lands on another node."""
    g = Scene(176, 100)
    g.plate(-40, 30, 40, 110, 0, 8, "vg-plate vg-plate--mute")     # draining
    for x, y in ((-18, 52), (18, 52), (-18, 88)):
        g.cube(x, y, 0, 9, "c-mute", 18)
    g.w(f'<polygon class="vg-slot" points="{fmt([g.P(9, 79), g.P(27, 79), g.P(27, 97), g.P(9, 97)])}"/>')
    g.plate(-40, -130, 40, -50, 0, 8)                                # receiving
    for x, y in ((-18, -108), (18, -108), (-18, -72)):
        g.cube(x, y, 0, 9, "c-base", 18)
    g.w(f'<polygon class="vg-slot vg-slot--hue" points="{fmt([g.P(9, -81), g.P(27, -81), g.P(27, -63), g.P(9, -63)])}"/>')
    g.curve((18, 88, 0), (18, 14, 34), 18, "vg-flow")
    g.cube(18, 0, 38, 9, "c-base", 18)                               # in flight
    g.curve((18, -12, 46), (18, -72, 2), 14, "vg-flow")
    g.text(16, 190, "drain", "vg-label--mute")
    g.text(16, 30, "maxUnavailable", "vg-label--hue")
    g.text(348, 150, "one or two", "", "end")
    g.text(348, 168, "at a time", "", "end")
    return g.svg()

def pools():
    """The cost case: a Spot pool for interruption-tolerant workloads and a
    separate on-demand pool, kept off Spot, for persistent and stateful ones."""
    g = Scene(176, 112)
    g.plate(-124, -50, -20, 50)                               # Spot pool
    for x in (-106, -84, -62, -40):
        for y in (-32, -10, 12, 34):
            g.cube(x, y, 0, 8, "c-hue", 14)
    g.plate(20, -36, 92, 36, 0, 6, "vg-plate vg-plate--base")  # on-demand pool
    for x, y in ((38, -18), (38, 18)):
        g.cube(x, y, 0, 9, "c-base", 18)
    for x, y in ((74, -18), (74, 18)):
        g.cyl(x, y, 0, 9, 16, "c-base")
    g.text(348, 30, "Spot pool", "vg-label--hue", "end")
    g.text(348, 48, "interruption-tolerant", "vg-label--mute", "end")
    g.text(16, 172, "on-demand pool", "vg-label--base")
    g.text(16, 190, "persistent, stateful", "vg-label--mute")
    return g.svg()


def telemetry():
    """The telemetry case: eBPF beneath unchanged pods collects logs, metrics
    and traces, and one thread joins them."""
    g = Scene(118, 126)
    g.plate(-46, -32, 46, 32, 0, 5, "vg-plate vg-plate--hue")  # eBPF
    g.plate(-46, -32, 46, 32, 30, 6)                          # the node, unchanged
    for x in (-24, 0, 24):
        for y in (-14, 14):
            g.cube(x, y, 30, 7, "c-mute", 14)
    tiles = [(66, -66), (96, -96), (126, -126)]
    z = 76
    for tx, ty in tiles:
        a, b = g.P(46, -32 + (tx - 66) / 3, 4), g.P(tx - 10, ty + 10, z - 2)
        g.w(f'<line class="vg-signal" x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}"/>')
    for i, (tx, ty) in enumerate(tiles):
        g.plate(tx - 13, ty - 13, tx + 13, ty + 13, z, 4, "vg-plate vg-plate--hue")
        g.on_z(z)
        if i == 0:                                            # logs
            for k, ln in enumerate((16, 11, 14)):
                g.w(f'<rect class="vg-tile" x="{tx - 8}" y="{ty - 7 + k * 6}" width="{ln}" height="3" rx="1.5"/>')
        elif i == 1:                                          # metrics
            g.w(f'<polyline class="vg-spark" points="{tx - 9},{ty + 4} {tx - 4},{ty - 2} {tx + 1},{ty + 2} {tx + 9},{ty - 6}"/>')
        else:                                                 # traces
            for k, (s0, ln) in enumerate(((0, 18), (4, 10), (8, 8))):
                g.w(f'<rect class="vg-tile" x="{tx - 9 + s0}" y="{ty - 7 + k * 6}" width="{ln}" height="3" rx="1.5"/>')
        g.end()
    c = [g.P(tx, ty, z + 10) for tx, ty in tiles]
    g.w(f'<polyline class="vg-thread" points="{fmt(c)}"/>')
    for X, Y in c:
        g.w(f'<circle class="vg-knot" cx="{X:.1f}" cy="{Y:.1f}" r="3.5"/>')
    g.text(276, 30, "logs, metrics, traces", "vg-label--mute", "middle")
    g.text(276, 118, "one thread", "vg-label--hue", "middle")
    g.text(16, 172, "eBPF", "vg-label--hue")
    g.text(16, 190, "no code changes", "vg-label--mute")
    return g.svg()


def docs():
    """The whole-platform item: architecture diagrams, service-to-service
    communication among them, and delivery pages with a cutover checklist."""
    g = Scene(176, 116)
    g.plate(-40, -130, 60, -40, 26, 3)                        # delivery page
    g.on_z(26)
    for k, (ln, tick) in enumerate(((70, True), (56, True), (64, False))):
        y = -118 + k * 16
        g.w(f'<rect class="vg-box" x="-28" y="{y}" width="9" height="9" rx="1.5"/>')
        if tick:
            g.w(f'<path class="vg-tick" d="M-26,{y + 4.5} l2.5,2.5 l4.5,-5"/>')
        g.w(f'<rect class="vg-line" x="-13" y="{y + 2.5}" width="{ln}" height="4" rx="2"/>')
    for k, ln in enumerate((80, 62)):
        g.w(f'<rect class="vg-line" x="-28" y="{-66 + k * 10}" width="{ln}" height="4" rx="2"/>')
    g.end()
    g.plate(-60, -10, 60, 50, 0, 3)                           # architecture diagram
    xs = (-44, -15, 15, 44)
    for x in xs:
        g.cube(x, 20, 0, 7, "c-base", 14)
    for a, b in zip(xs, xs[1:]):
        g.path([(a + 9, 20, 7), (b - 9, 20, 7)], "vg-flow")
    g.text(16, 30, "delivery pages", "vg-label--mute")
    g.text(348, 194, "service to service", "", "end")
    g.text(16, 194, "architecture diagrams", "vg-label--hue")
    return g.svg()



VIGNETTES = {f.__name__: f for f in (pools, telemetry, release, sizing, edge, dashboards, waves, capacity, docs)}

page = pathlib.Path(__file__).resolve().parent.parent.parent / "index.html"
html = page.read_text(encoding="utf-8")
html, n = re.subn(r"<!-- diagram:begin -->.*?<!-- diagram:end -->", lambda _: hero, html, flags=re.S)
if n != 1:
    raise SystemExit("index.html: missing diagram markers")
for name, build in VIGNETTES.items():
    block = f"<!-- vg:{name}:begin -->\n{build()}\n<!-- vg:{name}:end -->"
    html, n = re.subn(rf"<!-- vg:{name}:begin -->.*?<!-- vg:{name}:end -->", lambda _: block, html, flags=re.S)
    if n != 1:
        raise SystemExit(f"index.html: missing vg:{name} markers")
page.write_text(html, encoding="utf-8")
print(f"diagram + {len(VIGNETTES)} story drawings -> index.html")
