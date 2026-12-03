export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/** 0 → 1 as p runs from a to b. */
export const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a))

export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

/** Pinned-stage progress: 0 when stage top meets viewport top, 1 when pin is released. */
export const stageProgress = (top: number, stageH: number, pinH: number) => clamp(-top / Math.max(1, stageH - pinH))

export type Pose = { x: number; y: number; s: number; r: number; ry: number; o: number }

export const mixPoseInto = (out: Pose, a: Pose, b: Pose, t: number): Pose => {
  out.x = lerp(a.x, b.x, t)
  out.y = lerp(a.y, b.y, t)
  out.s = lerp(a.s, b.s, t)
  out.r = lerp(a.r, b.r, t)
  out.ry = lerp(a.ry, b.ry, t)
  out.o = lerp(a.o, b.o, t)
  return out
}

export const mixPose = (a: Pose, b: Pose, t: number): Pose =>
  mixPoseInto({ x: 0, y: 0, s: 1, r: 0, ry: 0, o: 1 }, a, b, t)

/** Layout unit: 1 at 1440px, smaller on tablets, phone-sized below 768. */
export const unit = (w: number) => (w >= 1024 ? w / 1440 : w >= 768 ? w / 1180 : Math.max(0.5, w / 640))

/** Stage unit: never larger than viewport height allows. */
export const unitWH = (w: number, h: number) => Math.min(unit(w), Math.max(0.5, h / 862))

export const DECK = 8 // stage-1 cards, 260 × 282 base

export function fanPoseInto(out: Pose, i: number, n: number, w: number, h: number): Pose {
  const u = unitWH(w, h)
  const d = i - (n - 1) / 2
  const step = w < 768 ? Math.min(40, (w - 150) / (n - 1)) : 120 * u
  out.x = w / 2 + d * step
  out.y = h * (w < 768 ? 0.6 : 0.65) + d * d * 1.2 * u
  out.s = 0.92 * u
  out.r = d * 2.4
  out.ry = -18
  out.o = 1
  return out
}

/** Hero fan: cards spread left → right, the last one in front. */
export function fanPose(i: number, n: number, w: number, h: number): Pose {
  return fanPoseInto({ x: 0, y: 0, s: 1, r: 0, ry: 0, o: 1 }, i, n, w, h)
}

export function stackPoseInto(out: Pose, i: number, n: number, cx: number, cy: number, w: number, h: number): Pose {
  const u = unitWH(w, h)
  const d = i - (n - 1) / 2
  out.x = cx + d * 2.5 * u
  out.y = cy - d * 1.8 * u
  out.s = 0.84 * u
  out.r = d * 1.6 - 5
  out.ry = -10
  out.o = 1
  return out
}

/** Collapsed deck around a centre. */
export function stackPose(i: number, n: number, cx: number, cy: number, w: number, h: number): Pose {
  return stackPoseInto({ x: 0, y: 0, s: 1, r: 0, ry: 0, o: 1 }, i, n, cx, cy, w, h)
}

export function stairPoseInto(out: Pose, i: number, w: number, h: number): Pose {
  const u = unitWH(w, h)
  if (w < 768) {
    out.x = w * 0.27 + i * w * 0.13
    out.y = h * 0.66 + i * h * 0.035
    out.s = 0.62 * u
    out.r = 0
    out.ry = -8
    out.o = 1
    return out
  }
  out.x = w * 0.473 + i * 155 * u
  out.y = h * 0.62 + i * 40 * u
  out.s = u
  out.r = 0
  out.ry = -12
  out.o = 1
  return out
}

/** Showcase staircase: down and to the right, running off the edge. */
export function stairPose(i: number, w: number, h: number): Pose {
  return stairPoseInto({ x: 0, y: 0, s: 1, r: 0, ry: 0, o: 1 }, i, w, h)
}

export const DECK2 = 7 // stage-2 cards: 230 × 230 base (info 230 × 280)

export function stair2PoseInto(out: Pose, j: number, w: number, h: number): Pose {
  const u = unitWH(w, h)
  if (w < 768) {
    out.x = w * 0.2 + j * w * 0.1
    out.y = h * 0.3 + j * h * 0.075
    out.s = 0.55 * u
    out.r = 0
    out.ry = -6
    out.o = 1
    return out
  }
  out.x = 190 * u + j * 172 * u
  out.y = h * 0.22 + j * h * 0.1
  out.s = u
  out.r = 0
  out.ry = -8
  out.o = 1
  return out
}

/** Stage 2 staircase from the top-left corner. */
export function stair2Pose(j: number, w: number, h: number): Pose {
  return stair2PoseInto({ x: 0, y: 0, s: 1, r: 0, ry: 0, o: 1 }, j, w, h)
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

  export function folderPoseInto(out: Pose, j: number, w: number, h: number): Pose {
    const f = folderBox(w, h)
    const slot = Math.max(0, FOLDER_SLOT[j])
    const c = slot % 3
    const r = Math.floor(slot / 3)
    out.x = f.x + f.pad + f.cell / 2 + c * (f.cell + f.gap)
    out.y = f.y + f.head + f.cell / 2 + r * (f.cell + f.gap)
    out.s = f.cell / 230
    out.r = 0
    out.ry = 0
    out.o = FOLDER_SLOT[j] < 0 ? 0 : 1
    return out
  }

  export function folderPose(j: number, w: number, h: number): Pose {
    return folderPoseInto({ x: 0, y: 0, s: 1, r: 0, ry: 0, o: 1 }, j, w, h)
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

