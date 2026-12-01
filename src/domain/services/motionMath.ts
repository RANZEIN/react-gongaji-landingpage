export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/** 0 → 1 as p runs from a to b. */
export const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a))

export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

/** Pinned-stage progress: 0 when stage top meets viewport top, 1 when pin is released. */
export const stageProgress = (top: number, stageH: number, pinH: number) => clamp(-top / Math.max(1, stageH - pinH))

export type Pose = { x: number; y: number; s: number; r: number; ry: number; o: number }

export const mixPose = (a: Pose, b: Pose, t: number): Pose => ({
  x: lerp(a.x, b.x, t),
  y: lerp(a.y, b.y, t),
  s: lerp(a.s, b.s, t),
  r: lerp(a.r, b.r, t),
  ry: lerp(a.ry, b.ry, t),
  o: lerp(a.o, b.o, t),
})

/** Layout unit: 1 at 1440px, smaller on tablets, phone-sized below 768. */
export const unit = (w: number) => (w >= 1024 ? w / 1440 : w >= 768 ? w / 1180 : Math.max(0.5, w / 640))

/** Stage unit: never larger than viewport height allows. */
export const unitWH = (w: number, h: number) => Math.min(unit(w), Math.max(0.5, h / 862))

export const DECK = 8 // stage-1 cards, 260 × 282 base

/** Hero fan: cards spread left → right, the last one in front. */
export function fanPose(i: number, n: number, w: number, h: number): Pose {
  const u = unitWH(w, h)
  const d = i - (n - 1) / 2
  const step = w < 768 ? Math.min(40, (w - 150) / (n - 1)) : 120 * u
  return { x: w / 2 + d * step, y: h * (w < 768 ? 0.6 : 0.65) + d * d * 1.2 * u, s: 0.92 * u, r: d * 2.4, ry: -18, o: 1 }
}

/** Collapsed deck around a centre. */
export function stackPose(i: number, n: number, cx: number, cy: number, w: number, h: number): Pose {
  const u = unitWH(w, h)
  const d = i - (n - 1) / 2
  return { x: cx + d * 2.5 * u, y: cy - d * 1.8 * u, s: 0.84 * u, r: d * 1.6 - 5, ry: -10, o: 1 }
}

/** Showcase staircase: down and to the right, running off the edge. */
export function stairPose(i: number, w: number, h: number): Pose {
  const u = unitWH(w, h)
  if (w < 768) return { x: w * 0.27 + i * w * 0.13, y: h * 0.66 + i * h * 0.035, s: 0.62 * u, r: 0, ry: -8, o: 1 }
  return { x: w * 0.473 + i * 155 * u, y: h * 0.62 + i * 40 * u, s: u, r: 0, ry: -12, o: 1 }
}

export const DECK2 = 7 // stage-2 cards: 230 × 230 base (info 230 × 280)

/** Stage 2 staircase from the top-left corner. */
export function stair2Pose(j: number, w: number, h: number): Pose {
  const u = unitWH(w, h)
  if (w < 768) return { x: w * 0.2 + j * w * 0.1, y: h * 0.3 + j * h * 0.075, s: 0.55 * u, r: 0, ry: -6, o: 1 }
  return { x: 190 * u + j * 172 * u, y: h * 0.22 + j * h * 0.1, s: u, r: 0, ry: -8, o: 1 }
}

/** Folder geometry: left, top, inner pad, cell size, gap (px). */
export function folderBox(w: number, h: number) {
  const u = unitWH(w, h)
  if (w < 768) {
    const fw = w * 0.88
    const pad = 10
    const gap = 8
    const cell = (fw - 2 * pad - 2 * gap) / 3
    return { x: w * 0.06, y: h * 0.42, w: fw, pad, cell, gap, head: 98 }
  }
  const fw = 606 * u
  const pad = 16 * u
  const gap = 12 * u
  const cell = (fw - 2 * pad - 2 * gap) / 3
  return { x: w - 102 * u - fw, y: h / 2 - 290 * u, w: fw, pad, cell, gap, head: 122 + pad }
}

/** Where card j lands in the folder (the info card has no slot). */
export const FOLDER_SLOT = [3, -1, 0, 1, 2, 4, 5] as const

export function folderPose(j: number, w: number, h: number): Pose {
  const f = folderBox(w, h)
  const slot = Math.max(0, FOLDER_SLOT[j])
  const c = slot % 3
  const r = Math.floor(slot / 3)
  return {
    x: f.x + f.pad + f.cell / 2 + c * (f.cell + f.gap),
    y: f.y + f.head + f.cell / 2 + r * (f.cell + f.gap),
    s: f.cell / 230,
    r: 0,
    ry: 0,
    o: FOLDER_SLOT[j] < 0 ? 0 : 1,
  }
}

/** Opacity for word i of n while paragraph progress runs 0 → 1. */
export const inkAt = (q: number, i: number, n: number) => 0.18 + 0.82 * clamp((q * (n + 2) - i) / 2)

/** Stage 3: expanding/shrinking banner rectangle at progress p. */
export function bannerRect(p: number, w: number, h: number) {
  const u = unitWH(w, h)
  const t = easeInOut(seg(p, 0, 0.5))
  const cw = Math.min(390 * u, w * 0.62)
  const ch = cw * (460 / 390)
  const a = { x: w * 0.03, y: h * 0.76, w: w * 0.94, h: h * 0.9 }
  const b = { x: w / 2 - cw / 2, y: h * 0.53 - ch / 2, w: cw, h: ch }
  return { x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), w: lerp(a.w, b.w, t), h: lerp(a.h, b.h, t), rad: lerp(18, 16, t) }
}

const MOBILE_WALL_INDEX: Record<number, { c: number; r: number }> = {
  0: { c: 0, r: 0 },
  1: { c: 1, r: 0 },
  2: { c: 2, r: 0 },
  10: { c: 0, r: 2 },
  11: { c: 1, r: 2 },
  12: { c: 2, r: 2 },
}

/** Stage 3: the portrait wall, 5 columns × 3 rows around the banner (3×2 framing on mobile). */
export function wallPose(k: number, w: number, h: number) {
  const u = unitWH(w, h)
  if (w < 768) {
    const slot = MOBILE_WALL_INDEX[k]
    if (!slot) return { x: w / 2, y: h * 0.53, hidden: true }
    const pitch = w * 0.31
    return { x: w / 2 + (slot.c - 1) * pitch, y: h * [0.19, 0.53, 0.86][slot.r], hidden: false }
  }
  const c = k % 5
  const r = Math.floor(k / 5)
  const pitch = 246 * u
  return { x: w / 2 + (c - 2) * pitch, y: h * [0.21, 0.53, 0.86][r], hidden: false }
}

