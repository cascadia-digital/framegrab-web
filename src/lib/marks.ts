// Grease-pencil geometry, drawn the way the app draws its pick rings:
// a loose wobbly superellipse (exponent 2.7) that overshoots its start, wobble fixed by a seed.

type Pt = [number, number];

const fmt = (n: number) => Math.round(n * 10) / 10;
const path = (pts: Pt[]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${fmt(x)} ${fmt(y)}`).join(' ');

/** A hand-drawn ring around (cx, cy). Returns the heavy pass and the faint second pass. */
export function ring(cx: number, cy: number, rx: number, ry: number, seed = 1): { heavy: string; faint: string } {
    const n = 2.7;
    const pass = (start: number, drift: number, wob: number) => {
        const pts: Pt[] = [];
        const total = Math.PI * 2 + 0.42; // overshoot past the start, like a pencil that doesn't stop on the dot
        for (let i = 0; i <= 96; i++) {
            const t = start + (total * i) / 96;
            const c = Math.cos(t), s = Math.sin(t);
            const k = 1 + wob * Math.sin(3 * t + seed) + wob * 0.6 * Math.sin(7 * t + seed * 2.3) + drift * (i / 96);
            pts.push([cx + rx * k * Math.sign(c) * Math.abs(c) ** (2 / n), cy + ry * k * Math.sign(s) * Math.abs(s) ** (2 / n)]);
        }
        return path(pts);
    };
    return { heavy: pass(-2.1 + seed * 0.3, 0.05, 0.022), faint: pass(-1.7 + seed * 0.2, -0.03, 0.03) };
}

/** A curved arrow from `from`, bending toward `via`, ending at `to`, with a two-stroke head. */
export function arrow(from: Pt, via: Pt, to: Pt, head = 15): { shaft: string; head: string } {
    const dx = to[0] - via[0], dy = to[1] - via[1];
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len, uy = dy / len;
    const side = (a: number): Pt => {
        const c = Math.cos(a), s = Math.sin(a);
        return [to[0] - head * (ux * c - uy * s), to[1] - head * (ux * s + uy * c)];
    };
    const [l, r] = [side(0.5), side(-0.5)];
    return {
        shaft: `M${fmt(from[0])} ${fmt(from[1])} Q${fmt(via[0])} ${fmt(via[1])} ${fmt(to[0])} ${fmt(to[1])}`,
        head: `M${fmt(l[0])} ${fmt(l[1])} L${fmt(to[0])} ${fmt(to[1])} L${fmt(r[0])} ${fmt(r[1])}`,
    };
}

/** A quick underline stroke, slightly bowed. */
export function underline(x1: number, x2: number, y: number): string {
    return `M${fmt(x1)} ${fmt(y)} Q${fmt((x1 + x2) / 2)} ${fmt(y + 5)} ${fmt(x2)} ${fmt(y - 2)}`;
}
