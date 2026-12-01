import { useEffect, useRef, useState } from "react"
import { getHoopGeometry, settled, stepBalls, type Ball } from "@/domain/services/hoopPhysics"
import {
  bannerRect,
  clamp,
  DECK,
  DECK2,
  easeInOut,
  easeOut,
  fanPose,
  FOLDER_SLOT,
  folderBox,
  folderPose,
  inkAt,
  lerp,
  mixPose,
  seg,
  stackPose,
  stageProgress,
  stair2Pose,
  stairPose,
  unit,
  unitWH,
  wallPose,
  type Pose,
} from "@/domain/services/motionMath"

export type LandingRefs = {
  rootRef: React.RefObject<HTMLDivElement>
  navRef: React.RefObject<HTMLElement>
  s1: React.RefObject<HTMLElement>
  pin1: React.RefObject<HTMLDivElement>
  heroText: React.RefObject<HTMLDivElement>
  showText: React.RefObject<HTMLDivElement>
  deck: React.MutableRefObject<(HTMLDivElement | null)[]>
  gate: React.RefObject<HTMLElement>
  gatePin: React.RefObject<HTMLDivElement>
  gateTrack: React.RefObject<HTMLDivElement>
  s2: React.RefObject<HTMLElement>
  pin2: React.RefObject<HTMLDivElement>
  whether: React.RefObject<HTMLDivElement>
  vision: React.RefObject<HTMLDivElement>
  folder: React.RefObject<HTMLDivElement>
  deck2: React.MutableRefObject<(HTMLDivElement | null)[]>
  s3: React.RefObject<HTMLElement>
  pin3: React.RefObject<HTMLDivElement>
  banner: React.RefObject<HTMLDivElement>
  appRow: React.RefObject<HTMLDivElement>
  wall: React.MutableRefObject<(HTMLDivElement | null)[]>
  bands: React.RefObject<HTMLElement>
  bandA: React.RefObject<HTMLDivElement>
  bandB: React.RefObject<HTMLDivElement>
  limeRef: React.RefObject<HTMLElement>
  limeTrack: React.RefObject<HTMLDivElement>
  pile: React.RefObject<HTMLDivElement>
  balls: React.MutableRefObject<(HTMLSpanElement | null)[]>
}

const GATE_SLIDE_PROGRESS = [0.16, 0.5, 0.84] as const

export function useLandingEngine() {
  const refs: LandingRefs = {
    rootRef: useRef<HTMLDivElement>(null),
    navRef: useRef<HTMLElement>(null),
    s1: useRef<HTMLElement>(null),
    pin1: useRef<HTMLDivElement>(null),
    heroText: useRef<HTMLDivElement>(null),
    showText: useRef<HTMLDivElement>(null),
    deck: useRef<(HTMLDivElement | null)[]>([]),
    gate: useRef<HTMLElement>(null),
    gatePin: useRef<HTMLDivElement>(null),
    gateTrack: useRef<HTMLDivElement>(null),
    s2: useRef<HTMLElement>(null),
    pin2: useRef<HTMLDivElement>(null),
    whether: useRef<HTMLDivElement>(null),
    vision: useRef<HTMLDivElement>(null),
    folder: useRef<HTMLDivElement>(null),
    deck2: useRef<(HTMLDivElement | null)[]>([]),
    s3: useRef<HTMLElement>(null),
    pin3: useRef<HTMLDivElement>(null),
    banner: useRef<HTMLDivElement>(null),
    appRow: useRef<HTMLDivElement>(null),
    wall: useRef<(HTMLDivElement | null)[]>([]),
    bands: useRef<HTMLElement>(null),
    bandA: useRef<HTMLDivElement>(null),
    bandB: useRef<HTMLDivElement>(null),
    limeRef: useRef<HTMLElement>(null),
    limeTrack: useRef<HTMLDivElement>(null),
    pile: useRef<HTMLDivElement>(null),
    balls: useRef<(HTMLSpanElement | null)[]>([]),
  }

  const [hoopScore, setHoopScore] = useState(0)
  const [swishTick, setSwishTick] = useState(0)
  const [gateSlide, setGateSlide] = useState(0)

  const scrollToGateSlide = (index: number) => {
    const gt = refs.gate.current
    const gpn = refs.gatePin.current
    if (!gt || !gpn) return
    const clampedIdx = clamp(Math.round(index), 0, GATE_SLIDE_PROGRESS.length - 1)
    const span = Math.max(1, gt.offsetHeight - gpn.clientHeight)
    const targetP = GATE_SLIDE_PROGRESS[clampedIdx]
    const targetTop = window.scrollY + gt.getBoundingClientRect().top + targetP * span
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    window.scrollTo({ top: targetTop, behavior: reduceMotion ? "auto" : "smooth" })
  }

  useEffect(() => {
    const root = refs.rootRef.current
    if (!root) return

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    let reduced = mq.matches
    const onMq = () => {
      reduced = mq.matches
      root.classList.toggle("gj-reduce", reduced)
      kick()
    }
    root.classList.toggle("gj-reduce", reduced)
    root.classList.add("gj-ready")

    const t0 = performance.now()
    let raf = 0
    let lastT = t0
    let lastGateSlide = 0

    const sim = {
      on: false,
      bs: [] as Ball[],
      W: 0,
      H: 0,
      started: false,
      dragIdx: -1,
      pointerId: -1,
      startX: 0,
      startY: 0,
      lastX: 0,
      lastY: 0,
      lastTime: 0,
    }

    const startPile = () => {
      const box = refs.pile.current
      if (!box || sim.started) return
      sim.started = true
      sim.W = box.clientWidth
      sim.H = box.clientHeight
      const n = refs.balls.current.length
      const r = sim.W < 500 ? 24 : 36
      sim.bs = refs.balls.current.map((_, i) => {
        const y = -60 - i * 70 - (i % 3) * 30
        return {
          x: r + sim.W * 0.04 + ((i * 0.618 * sim.W * 0.3) % (sim.W * 0.3)),
          y,
          prevY: y,
          vx: (i % 2 ? 1 : -1) * (40 + (i * 37) % 90),
          vy: 0,
          a: (i * 47) % 360,
          r,
        }
      })
      if (reduced || n === 0) {
        for (let k = 0; k < 900; k++) stepBalls(sim.bs, sim.W, sim.H, 1 / 120)
      } else {
        sim.on = true
      }
    }

    const drawPile = () => {
      sim.bs.forEach((b, i) => {
        const el = refs.balls.current[i]
        if (el) {
          el.style.transform = `translate3d(${(b.x - b.r).toFixed(1)}px,${(b.y - b.r).toFixed(1)}px,0) rotate(${b.a.toFixed(1)}deg)`
        }
      })
    }

    const setPose = (el: HTMLElement | null, p: Pose, bw: number, bh: number) => {
      if (!el) return
      el.style.transform = `translate3d(${(p.x - bw / 2).toFixed(1)}px,${(p.y - bh / 2).toFixed(1)}px,0) perspective(1400px) rotateY(${p.ry.toFixed(2)}deg) rotate(${p.r.toFixed(2)}deg) scale(${p.s.toFixed(4)})`
      el.style.opacity = p.o.toFixed(3)
    }

    const flag = (el: HTMLElement | null, cls: string, on: boolean) => el && el.classList.toggle(cls, on)

    const frame = (now: number) => {
      raf = 0
      const dt = Math.min(0.05, (now - lastT) / 1000)
      lastT = now
      const t = reduced ? 99 : (now - t0) / 1000
      const w = root.clientWidth
      let again = false
      flag(refs.navRef.current, "gj-solid", root.getBoundingClientRect().top < -40)

      // Stage 1: hero fan -> stack -> ecosystem staircase
      const st1 = refs.s1.current
      const pn1 = refs.pin1.current
      if (st1 && pn1) {
        const h = pn1.clientHeight
        const r = st1.getBoundingClientRect()
        const p = stageProgress(r.top, st1.offsetHeight, h)
        const fanIn = easeInOut(seg(t, 1.35, 2.35))
        const k1 = easeInOut(seg(p, 0.06, 0.28))
        const fanAmt = fanIn * (1 - k1)
        const cy = lerp(h * (w < 768 ? 0.6 : 0.65), h * 0.8, easeInOut(seg(p, 0.1, 0.34)))
        const m2 = easeInOut(seg(p, 0.34, 0.46))
        const s0 = stairPose(0, w, h)
        const cx = lerp(w / 2, s0.x, m2)
        const cyy = lerp(cy, s0.y, m2)
        const rise = easeOut(seg(t, 0.35, 1.25))
        for (let i = 0; i < DECK; i++) {
          let pose = mixPose(stackPose(i, DECK, cx, cyy, w, h), fanPose(i, DECK, w, h), fanAmt)
          const ti = easeInOut(seg(p, 0.44 + i * 0.02, 0.62 + i * 0.02))
          if (ti > 0) pose = mixPose(pose, stairPose(i, w, h), ti)
          if (i === DECK - 1 && t < 1.6) {
            pose = {
              ...pose,
              y: lerp(h + 260, pose.y, rise),
              r: lerp(-32, pose.r, easeInOut(seg(t, 0.6, 1.6))),
              ry: lerp(0, pose.ry, rise),
            }
          } else if (i < DECK - 1) {
            pose.o = seg(t, 0.95, 1.15)
          }
          setPose(refs.deck.current[i], pose, 260, 282)
        }
        const ht = refs.heroText.current
        if (ht) {
          const foot = ht.querySelector(".gj-hero-foot") as HTMLElement | null
          if (foot) {
            const f = fanPose(0, DECK, w, h)
            foot.style.top = (fanPose(3, DECK, w, h).y + 141 * f.s + 26 - ht.offsetTop).toFixed(1) + "px"
            foot.style.opacity = (1 - seg(p, 0.03, 0.12)).toFixed(3)
          }
          const a = easeInOut(seg(p, 0.04, 0.3))
          ht.style.transform = `translate3d(0,${(-a * h * 0.42).toFixed(1)}px,0)`
          ht.style.opacity = (1 - seg(p, 0.2, 0.34)).toFixed(3)
          ht.style.visibility = p > 0.36 ? "hidden" : "visible"
        }
        flag(pn1, "gj-tags1", t > 2.3 && p < 0.2)
        flag(pn1, "gj-tags2", p > 0.68)
        flag(refs.showText.current, "gj-in", p > 0.4)
        if (t < 2.6) again = true
      }

      // Gateway horizontal video showcase (snaps cleanly per video slide, never half-scrolled)
      const gt = refs.gate.current
      const gpn = refs.gatePin.current
      const gtr = refs.gateTrack.current
      if (gt && gpn && gtr) {
        const gh = gpn.clientHeight
        const gr = gt.getBoundingClientRect()
        const gp = stageProgress(gr.top, gt.offsetHeight, gh)
        const nextIdx = gp < 0.33 ? 0 : gp < 0.67 ? 1 : 2
        gtr.style.transform = `translate3d(${(-nextIdx * 100).toFixed(0)}%,0,0)`
        if (nextIdx !== lastGateSlide) {
          lastGateSlide = nextIdx
          setGateSlide(nextIdx)
        }
      }

      // Stage 2: inked paragraph + riffling deck -> staircase -> folder
      const st2 = refs.s2.current
      const pn2 = refs.pin2.current
      if (st2 && pn2) {
        const h = pn2.clientHeight
        const r = st2.getBoundingClientRect()
        const p = stageProgress(r.top, st2.offsetHeight, h)
        const q = seg(p, 0, 0.32)
        const u = unitWH(w, h)
        const cx = w < 768 ? w * 0.5 : w * 0.52
        const cy = w < 768 ? h * 0.3 : h * 0.33
        for (let j = 0; j < DECK2; j++) {
          const d = j - (DECK2 - 1) / 2
          const lift = Math.max(0, Math.sin(clamp(q * 6 - (DECK2 - 1 - j) * 0.7, 0, 1) * Math.PI))
          let pose: Pose = {
            x: cx + d * 7 * u + lift * 40 * u * (j % 2 ? 1 : -1),
            y: cy - d * 3 * u - lift * 70 * u,
            s: (w < 768 ? 0.62 : 1.05) * u,
            r: d * 5 + Math.sin(q * 7 + j) * 5 + lift * 12,
            ry: -6,
            o: j === 1 ? 0 : 1,
          }
          const tj = easeInOut(seg(p, 0.34 + j * 0.015, 0.52 + j * 0.015))
          if (tj > 0) pose = mixPose(pose, stair2Pose(j, w, h), tj)
          if (j === 1) pose.o = seg(p, 0.36, 0.46) * (1 - seg(p, 0.58, 0.66))
          const order = Math.max(0, FOLDER_SLOT[j])
          const fj = easeInOut(seg(p, 0.6 + order * 0.015, 0.78 + order * 0.015))
          if (fj > 0 && j !== 1) pose = mixPose(pose, folderPose(j, w, h), fj)
          setPose(refs.deck2.current[j], pose, 230, j === 1 ? 280 : 230)
        }
        const words = pn2.querySelectorAll(".gj-sw")
        words.forEach((el, i) => {
          ;(el as HTMLElement).style.opacity = inkAt(reduced ? 1 : q, i, words.length).toFixed(3)
        })
        const wt = refs.whether.current
        if (wt) {
          const a = seg(p, 0.3, 0.4)
          wt.style.opacity = (1 - a).toFixed(3)
          wt.style.transform = `translate3d(0,${(-a * 60).toFixed(1)}px,0)`
          wt.style.visibility = p > 0.42 ? "hidden" : "visible"
        }
        const fd = refs.folder.current
        if (fd) {
          const f = folderBox(w, h)
          const a = easeOut(seg(p, 0.6, 0.74))
          fd.style.left = f.x.toFixed(1) + "px"
          fd.style.top = f.y.toFixed(1) + "px"
          fd.style.width = f.w.toFixed(1) + "px"
          fd.style.height = (f.head + 2 * f.cell + f.gap + f.pad).toFixed(1) + "px"
          fd.style.opacity = a.toFixed(3)
          fd.style.transform = `translate3d(0,${((1 - a) * 40).toFixed(1)}px,0)`
        }
        flag(refs.vision.current, "gj-in", p > 0.66)
        flag(pn2, "gj-doodled", p > 0.7)
      }

      // Stage 3: banner shrinks into center of mentor & learner wall
      const st3 = refs.s3.current
      const pn3 = refs.pin3.current
      if (st3 && pn3) {
        const h = pn3.clientHeight
        const r = st3.getBoundingClientRect()
        const p = stageProgress(r.top, st3.offsetHeight, h)
        const b = bannerRect(p, w, h)
        const bn = refs.banner.current
        if (bn) {
          bn.style.left = b.x.toFixed(1) + "px"
          bn.style.top = b.y.toFixed(1) + "px"
          bn.style.width = b.w.toFixed(1) + "px"
          bn.style.height = b.h.toFixed(1) + "px"
          bn.style.borderRadius = b.rad.toFixed(1) + "px"
        }
        flag(pn3, "gj-card-on", p > 0.52)
        const ar = refs.appRow.current
        if (ar) {
          ar.style.transform = `translate3d(-50%,${(-seg(p, 0, 0.4) * h * 0.4).toFixed(1)}px,0)`
          ar.style.opacity = (1 - seg(p, 0.12, 0.32)).toFixed(3)
        }
        const u = unitWH(w, h)
        const tw = w < 768 ? w * 0.27 : 195 * u
        const th = tw * (210 / 195)
        refs.wall.current.forEach((el, k) => {
          if (!el) return
          const wp = wallPose(k, w, h)
          if (wp.hidden) {
            el.style.opacity = "0"
            return
          }
          const a = easeOut(seg(p, 0.35 + (k % 5) * 0.03, 0.55 + (k % 5) * 0.03))
          const dx = (wp.x - w / 2) * (1 - a) * 0.5
          const dy = (wp.y - h * 0.53) * (1 - a) * 0.5
          el.style.width = tw.toFixed(1) + "px"
          el.style.height = th.toFixed(1) + "px"
          el.style.transform = `translate3d(${(wp.x - tw / 2 + dx).toFixed(1)}px,${(wp.y - th / 2 + dy).toFixed(1)}px,0) scale(${(0.7 + 0.3 * a).toFixed(3)})`
          el.style.opacity = a.toFixed(3)
        })
      }

      // Feature bands drift apart with scroll
      const bd = refs.bands.current
      if (bd) {
        const r = bd.getBoundingClientRect()
        const vh = window.innerHeight
        const pr = clamp((vh - r.top) / (vh + r.height))
        const u = unit(w)
        if (refs.bandA.current) refs.bandA.current.style.transform = `translate3d(${(40 * u - pr * 420 * u).toFixed(1)}px,0,0)`
        if (refs.bandB.current) refs.bandB.current.style.transform = `translate3d(${(-380 * u + pr * 420 * u).toFixed(1)}px,0,0)`
      }

      // Lime marquee & hoop simulation
      const lm = refs.limeRef.current
      if (lm) {
        const r = lm.getBoundingClientRect()
        const vh = window.innerHeight
        const tr = refs.limeTrack.current
        if (tr) {
          const half = tr.scrollWidth / 2 || 1
          const x = (((window.scrollY * 0.6 + (reduced ? 0 : t * 40)) % half) + half) % half
          tr.style.transform = `translate3d(${(-x).toFixed(1)}px,0,0)`
          if (!reduced && r.bottom > 0 && r.top < vh) again = true
        }
        if (r.top < vh * 0.7 && r.bottom > 0) startPile()
      }
      if (sim.on) {
        const sub = 4
        let deltaScore = 0
        for (let k = 0; k < sub; k++) deltaScore += stepBalls(sim.bs, sim.W, sim.H, dt / sub)
        if (deltaScore > 0) {
          setHoopScore((s) => s + deltaScore)
          setSwishTick((ticks) => ticks + 1)
        }
        if (settled(sim.bs) && sim.bs.every((b) => b.y > 0)) sim.on = false
        else again = true
      }
      if (sim.started) drawPile()

      if (again) raf = requestAnimationFrame(frame)
    }

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame)
    }
    kick()

    // Step-snapping inside the pinned Gateway showcase (shared by desktop wheel and touch swipe)
    let gateLockUntil = 0
    let gateScrollSettleTimer = 0
    const getGateState = () => {
      const gt = refs.gate.current
      const gpn = refs.gatePin.current
      if (!gt || !gpn) return null
      const gr = gt.getBoundingClientRect()
      const gh = gpn.clientHeight
      const gp = stageProgress(gr.top, gt.offsetHeight, gh)
      const curIdx = gp < 0.33 ? 0 : gp < 0.67 ? 1 : 2
      return {
        gt,
        gh,
        gp,
        curIdx,
        isPinned: gr.top <= 4 && gr.bottom >= gh - 4,
        isStrictlyInside: gr.top < -4 && gr.bottom > gh + 4,
      }
    }

    const stepGateSlide = (dir: 1 | -1, e?: Event, allowExit = true): boolean => {
      const state = getGateState()
      if (!state || !state.isPinned) return false
      const now = performance.now()
      const targetIdx = state.curIdx + dir
      if (targetIdx < 0 || targetIdx > 2) {
        if (now < gateLockUntil) {
          e?.preventDefault()
          return true
        }
        if (allowExit) return false
        e?.preventDefault()
        return true
      }
      e?.preventDefault()
      if (now < gateLockUntil) return true
      gateLockUntil = now + 920
      scrollToGateSlide(targetIdx)
      return true
    }

    let wheelAccum = 0
    let wheelLastAt = 0
    const onGateWheel = (e: WheelEvent) => {
      const state = getGateState()
      if (!state || !state.isPinned || e.deltaY === 0) {
        wheelAccum = 0
        return
      }
      const now = performance.now()
      if (now < gateLockUntil) {
        e.preventDefault()
        wheelAccum = 0
        return
      }
      const dir = e.deltaY > 0 ? 1 : -1
      if ((dir < 0 && state.curIdx === 0) || (dir > 0 && state.curIdx === 2)) {
        wheelAccum = 0
        return
      }
      // Hold pinned position while accumulating enough wheel travel to avoid accidental micro-scroll jumps
      e.preventDefault()
      if (now - wheelLastAt > 160 || (wheelAccum !== 0 && Math.sign(e.deltaY) !== Math.sign(wheelAccum))) {
        wheelAccum = 0
      }
      wheelLastAt = now
      wheelAccum += e.deltaY
      if (Math.abs(wheelAccum) < 65) return
      wheelAccum = 0
      stepGateSlide(dir, e, true)
    }

    let touchActive = false
    let touchInBanner = false
    let touchHandled = false
    let touchStartX = 0
    let touchStartY = 0

    const onGateTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) {
        touchActive = false
        return
      }
      const targetEl = e.target as Element | null
      if (targetEl?.closest("button, a")) {
        touchActive = false
        return
      }
      const t0Touch = e.touches[0]
      touchActive = true
      touchHandled = false
      touchInBanner = Boolean(targetEl?.closest(".gj-banner"))
      touchStartX = t0Touch.clientX
      touchStartY = t0Touch.clientY
    }

    const onGateTouchMove = (e: TouchEvent) => {
      if (!touchActive || e.touches.length !== 1) return
      const cur = e.touches[0]
      const dx = cur.clientX - touchStartX
      const dy = cur.clientY - touchStartY
      const absX = Math.abs(dx)
      const absY = Math.abs(dy)

      if (touchInBanner && absX > absY && absX >= 44) {
        if (!touchHandled) {
          stepGateSlide(dx < 0 ? 1 : -1, e, false)
          touchHandled = true
        } else {
          e.preventDefault()
        }
        return
      }

      if (absY >= absX && absY >= 48) {
        if (!touchHandled) {
          if (stepGateSlide(dy < 0 ? 1 : -1, e, true)) touchHandled = true
        } else {
          const state = getGateState()
          if (state?.isPinned && performance.now() < gateLockUntil) e.preventDefault()
        }
      }
    }

    const onGateTouchEnd = () => {
      touchActive = false
      touchHandled = false
      touchInBanner = false
    }

    const onGateScrollSettle = () => {
      window.clearTimeout(gateScrollSettleTimer)
      gateScrollSettleTimer = window.setTimeout(() => {
        if (performance.now() < gateLockUntil) return
        const state = getGateState()
        if (!state || !state.isStrictlyInside) return
        const targetP = GATE_SLIDE_PROGRESS[state.curIdx]
        if (Math.abs(state.gp - targetP) > 0.04) {
          scrollToGateSlide(state.curIdx)
        }
      }, 180)
    }

    const onPileDown = (e: PointerEvent) => {
      const box = refs.pile.current
      if (!box || !sim.started) return
      const rb = box.getBoundingClientRect()
      const mx = e.clientX - rb.left
      const my = e.clientY - rb.top
      let pick = -1
      let best = Infinity
      sim.bs.forEach((b, i) => {
        const d = Math.hypot(b.x - mx, b.y - my)
        if (d <= b.r * 1.35 && d < best) {
          best = d
          pick = i
        }
      })
      if (pick < 0) return
      const b = sim.bs[pick]
      b.grab = true
      b.vx = 0
      b.vy = 0
      sim.dragIdx = pick
      sim.pointerId = e.pointerId
      sim.startX = mx
      sim.startY = my
      sim.lastX = mx
      sim.lastY = my
      sim.lastTime = performance.now()
      refs.balls.current[pick]?.classList.add("is-grab")
      try {
        box.setPointerCapture(e.pointerId)
      } catch {
        // ignore unsupported pointer capture
      }
      sim.on = true
      kick()
    }

    const onPileMove = (e: PointerEvent) => {
      const box = refs.pile.current
      if (!box || !sim.started) return
      const rb = box.getBoundingClientRect()
      const mx = e.clientX - rb.left
      const my = e.clientY - rb.top

      if (sim.dragIdx >= 0 && e.pointerId === sim.pointerId) {
        const b = sim.bs[sim.dragIdx]
        if (!b) return
        const now = performance.now()
        const ddt = Math.max(0.008, (now - sim.lastTime) / 1000)
        const ivx = clamp((mx - sim.lastX) / ddt, -1800, 1800)
        const ivy = clamp((my - sim.lastY) / ddt, -1800, 1800)
        b.vx = lerp(b.vx, ivx, 0.65)
        b.vy = lerp(b.vy, ivy, 0.65)
        b.x = clamp(mx, b.r, sim.W - b.r)
        b.y = clamp(my, -90, sim.H - b.r)
        sim.lastX = mx
        sim.lastY = my
        sim.lastTime = now
        sim.on = true
        kick()
        return
      }

      if (reduced || e.pointerType === "touch") return
      let hit = false
      for (const b of sim.bs) {
        const dx = b.x - mx
        const dy = b.y - my
        const d = Math.hypot(dx, dy)
        if (d < b.r * 2.2) {
          b.vx += (dx / (d || 1)) * 520
          b.vy -= 520 + Math.random() * 300
          hit = true
        }
      }
      if (hit) {
        sim.on = true
        kick()
      }
    }

    const onPileUp = (e: PointerEvent) => {
      if (sim.dragIdx < 0 || e.pointerId !== sim.pointerId) return
      const box = refs.pile.current
      const b = sim.bs[sim.dragIdx]
      refs.balls.current[sim.dragIdx]?.classList.remove("is-grab")
      if (b) {
        b.grab = false
        if (box) {
          const rb = box.getBoundingClientRect()
          const mx = e.clientX - rb.left
          const my = e.clientY - rb.top
          const moved = Math.hypot(mx - sim.startX, my - sim.startY)
          if (moved < 10) {
            const hoop = getHoopGeometry(sim.W, sim.H)
            const targetX = hoop.rimLeft + hoop.rimW * 0.52
            const apexY = Math.min(b.y - 40, hoop.rimY - (sim.W < 500 ? 64 : 88))
            const g = 2600
            const tUp = Math.sqrt((2 * Math.max(20, b.y - apexY)) / g)
            const tDown = Math.sqrt((2 * Math.max(20, hoop.rimY - apexY)) / g)
            const flight = tUp + tDown
            b.vx = clamp((targetX - b.x) / flight, -1400, 1400)
            b.vy = clamp(-g * tUp, -1700, -480)
          }
        }
      }
      sim.dragIdx = -1
      sim.pointerId = -1
      sim.on = true
      kick()
    }

    const pileEl = refs.pile.current
    pileEl?.addEventListener("pointerdown", onPileDown)
    pileEl?.addEventListener("pointermove", onPileMove)
    pileEl?.addEventListener("pointerup", onPileUp)
    pileEl?.addEventListener("pointercancel", onPileUp)

    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) if (e.isIntersecting) (e.target as HTMLElement).classList.add("gj-in")
      },
      { rootMargin: "0px 0px 80px 0px", threshold: 0.01 },
    )
    root.querySelectorAll("[data-rv]").forEach((el) => io.observe(el))

    const onResize = () => {
      if (refs.pile.current && sim.started) {
        sim.W = refs.pile.current.clientWidth
        sim.H = refs.pile.current.clientHeight
        sim.on = true
      }
      kick()
    }
    const onScroll = () => {
      kick()
      onGateScrollSettle()
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("wheel", onGateWheel, { passive: false })
    window.addEventListener("touchstart", onGateTouchStart, { passive: true })
    window.addEventListener("touchmove", onGateTouchMove, { passive: false })
    window.addEventListener("touchend", onGateTouchEnd, { passive: true })
    window.addEventListener("touchcancel", onGateTouchEnd, { passive: true })
    window.addEventListener("resize", onResize)
    mq.addEventListener("change", onMq)
    const heroIn = window.setTimeout(() => refs.heroText.current?.classList.add("gj-in"), reduced ? 0 : 150)

    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(heroIn)
      window.clearTimeout(gateScrollSettleTimer)
      io.disconnect()
      pileEl?.removeEventListener("pointerdown", onPileDown)
      pileEl?.removeEventListener("pointermove", onPileMove)
      pileEl?.removeEventListener("pointerup", onPileUp)
      pileEl?.removeEventListener("pointercancel", onPileUp)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("wheel", onGateWheel)
      window.removeEventListener("touchstart", onGateTouchStart)
      window.removeEventListener("touchmove", onGateTouchMove)
      window.removeEventListener("touchend", onGateTouchEnd)
      window.removeEventListener("touchcancel", onGateTouchEnd)
      window.removeEventListener("resize", onResize)
      mq.removeEventListener("change", onMq)
    }
  }, [])

  return { refs, hoopScore, swishTick, gateSlide, scrollToGateSlide }
}
