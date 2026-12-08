export type Ball = {
  x: number
  y: number
  prevY: number
  vx: number
  vy: number
  a: number
  r: number
  grab?: boolean
}

export type HoopGeometry = {
  rimLeft: number
  rimRight: number
  rimW: number
  rimY: number
  boardTop: number
  boardBottom: number
}

export function getHoopGeometry(W: number, H: number): HoopGeometry {
  const isMobile = W < 500
  const rimW = isMobile ? 76 : 114
  const rimRight = Math.max(rimW + 24, W - (isMobile ? 16 : 32))
  const rimLeft = rimRight - rimW
  const rimY = Math.round(H * 0.28)
  const boardTop = rimY - (isMobile ? 48 : 66)
  const boardBottom = rimY + 8
  return { rimLeft, rimRight, rimW, rimY, boardTop, boardBottom }
}

/** Advances the lime-box basketball pile physics step by dt seconds, returning hoop scores. */
export function stepBalls(
  bs: Ball[],
  W: number,
  H: number,
  dt: number,
  g = 2600,
  hoop: HoopGeometry = getHoopGeometry(W, H),
): number {
  let scored = 0
  const rimMinDist = bs.length > 0 ? bs[0].r + 5 : 29
  const rimMinSq = rimMinDist * rimMinDist
  for (let i = 0; i < bs.length; i++) {
    const b = bs[i]
    b.prevY = b.y
    if (b.grab) continue
    b.vy += g * dt
    b.x += b.vx * dt
    b.y += b.vy * dt
    if (b.y + b.r > H) {
      b.y = H - b.r
      b.vy = -b.vy * 0.28
      b.vx *= 0.92
      if (Math.abs(b.vy) < 30) b.vy = 0
    }
    if (b.x - b.r < 0) {
      b.x = b.r
      b.vx = Math.abs(b.vx) * 0.4
    }
    if (b.x + b.r > W) {
      b.x = W - b.r
      b.vx = -Math.abs(b.vx) * 0.4
    }
    if (b.y > hoop.boardTop - b.r && b.y < hoop.boardBottom + b.r) {
      const distToBoard = hoop.rimRight - b.x
      if (distToBoard > 0 && distToBoard < b.r) {
        b.x = hoop.rimRight - b.r
        if (b.vx > 0) b.vx = -b.vx * 0.55
      } else if (distToBoard <= 0 && distToBoard > -b.r - 8) {
        b.x = hoop.rimRight + 8 + b.r
        if (b.vx < 0) b.vx = -b.vx * 0.55
      }
    }
    const rdx = b.x - hoop.rimLeft
    const rdy = b.y - hoop.rimY
    const rDistSq = rdx * rdx + rdy * rdy
    const rMin = b.r + 5
    if (rDistSq < rimMinSq || rDistSq < rMin * rMin) {
      const rd = Math.sqrt(rDistSq) || 0.001
      const nx = rdx / rd
      const ny = rdy / rd
      b.x = hoop.rimLeft + nx * rMin
      b.y = hoop.rimY + ny * rMin
      const vn = b.vx * nx + b.vy * ny
      if (vn < 0) {
        b.vx -= 1.5 * vn * nx
        b.vy -= 1.5 * vn * ny
      }
    }
    if (
      b.vy > 0 &&
      b.prevY <= hoop.rimY &&
      b.y >= hoop.rimY &&
      b.x > hoop.rimLeft + b.r * 0.3 &&
      b.x < hoop.rimRight - b.r * 0.25
    ) {
      scored += 1
      b.vy *= 0.62
      b.vx *= 0.45
    }
    b.a += (b.vx * dt * 180) / (Math.PI * b.r)
  }

  for (let i = 0; i < bs.length; i++) {
    const p = bs[i]
    for (let j = i + 1; j < bs.length; j++) {
      const q = bs[j]
      if (p.grab || q.grab) continue
      const dx = q.x - p.x
      const dy = q.y - p.y
      const min = p.r + q.r
      const dSq = dx * dx + dy * dy
      if (dSq >= min * min) continue
      const d = Math.sqrt(dSq) || 0.001
      const nx = dx / d
      const ny = dy / d
      const push = (min - d) * 0.5
      p.x -= nx * push
      p.y -= ny * push
      q.x += nx * push
      q.y += ny * push
      const rel = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny
      if (rel < 0) {
        const imp = -0.625 * rel
        p.vx -= imp * nx
        p.vy -= imp * ny
        q.vx += imp * nx
        q.vy += imp * ny
      }
    }
  }
  return scored
}

export const settled = (bs: Ball[]) => bs.every((b) => !b.grab && Math.abs(b.vx) < 6 && Math.abs(b.vy) < 6)

