import { useCallback, useEffect, useRef } from "react"
import { getHoopGeometry, settled, stepBalls, type Ball, type HoopGeometry } from "@/domain/services/hoopPhysics"
import {
  bannerRect,
  clamp,
  DECK,
  DECK2,
  easeInOut,
  easeOut,
  fanPose,
  fanPoseInto,
  FOLDER_SLOT,
  folderBox,
  folderPoseInto,
  inkAt,
  lerp,
  mixPoseInto,
  seg,
  stackPoseInto,
  stageProgress,
  stair2PoseInto,
  stairPoseInto,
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

const GATE_SLIDE_PROGRESS = [0.04, 0.5, 0.96] as const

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

  const gateSlideListenersRef = useRef<Set<(index: number) => void>>(new Set())
  const hoopListenersRef = useRef<Set<(delta: number) => void>>(new Set())

  const subscribeGateSlide = useCallback((cb: (index: number) => void) => {
    gateSlideListenersRef.current.add(cb)
    return () => {
      gateSlideListenersRef.current.delete(cb)
    }
  }, [])

  const subscribeHoopScore = useCallback((cb: (delta: number) => void) => {
    hoopListenersRef.current.add(cb)
    return () => {
      hoopListenersRef.current.delete(cb)
    }
  }, [])

  const scrollToGateSlide = useCallback((index: number) => {
    const gt = refs.gate.current
    const gpn = refs.gatePin.current
    if (!gt || !gpn) return
    const clampedIdx = clamp(Math.round(index), 0, GATE_SLIDE_PROGRESS.length - 1)
    const span = Math.max(1, gt.offsetHeight - gpn.clientHeight)
    const targetP = GATE_SLIDE_PROGRESS[clampedIdx]
    const targetTop = window.scrollY + gt.getBoundingClientRect().top + targetP * span
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    window.scrollTo({ top: targetTop, behavior: reduceMotion ? "auto" : "smooth" })
  }, [])

  useEffect(() => {
    const root = refs.rootRef.current
    if (!root) return

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    let reduced = mq.matches
    const supportsViewTimeline =
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("animation-timeline", "view()") &&
      CSS.supports("view-timeline-name", "--gj-bands-view")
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
      hoop: null as HoopGeometry | null,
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

    const ballT: string[] = []
    let pileW = 0
    let pileH = 0
    const startPile = () => {
      const box = refs.pile.current
      if (!box || sim.started) return
      sim.started = true
      // Use cached dimensions from syncLayoutMetrics() so mid-scroll startup causes zero forced reflow
      sim.W = pileW || box.clientWidth
      sim.H = pileH || box.clientHeight
      sim.hoop = getHoopGeometry(sim.W, sim.H)
      const n = refs.balls.current.length
      const r = sim.W < 500 ? 24 : 36
      sim.bs = refs.balls.current.map((_, i) => {
        const y = -60 - i * 70 - (i % 3) * 30
        ballT[i] = ""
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
        for (let k = 0; k < 900; k++) stepBalls(sim.bs, sim.W, sim.H, 1 / 120, 2600, sim.hoop)
      } else {
        sim.on = true
      }
    }

    const drawPile = () => {
      const ballEls = refs.balls.current
      for (let i = 0; i < sim.bs.length; i++) {
        const el = ballEls[i]
        if (!el) continue
        const b = sim.bs[i]
        const tx = Math.round((b.x - b.r) * 2) * 0.5
        const ty = Math.round((b.y - b.r) * 2) * 0.5
        const ang = Math.round(b.a * 2) * 0.5
        const nextT = `translate3d(${tx}px,${ty}px,0) rotate(${ang}deg)`
        if (ballT[i] !== nextT) {
          ballT[i] = nextT
          el.style.transform = nextT
        }
      }
    }

    const deckOp1 = new Array(DECK).fill(-1)
    const deckOp2 = new Array(DECK2).fill(-1)
    const deckT1 = new Array<string>(DECK).fill("")
    const deckT2 = new Array<string>(DECK2).fill("")
    const poseA: Pose = { x: 0, y: 0, s: 1, r: 0, ry: 0, o: 1 }
    const poseB: Pose = { x: 0, y: 0, s: 1, r: 0, ry: 0, o: 1 }
    const poseC: Pose = { x: 0, y: 0, s: 1, r: 0, ry: 0, o: 1 }
    const poseCur: Pose = { x: 0, y: 0, s: 1, r: 0, ry: 0, o: 1 }

    const setPose = (
      el: HTMLElement | null,
      opCache: number[],
      tCache: string[],
      idx: number,
      p: Pose,
      bw: number,
      bh: number,
    ) => {
      if (!el) return
      const opI = p.o <= 0 ? 0 : p.o >= 1 ? 1000 : Math.round(p.o * 1000)
      if (opI > 2) {
        // Pure 2D affine GPU transform (avoids non-affine perspective(1400px) 3D shaders across 8 stacked cards)
        const tx = Math.round((p.x - bw / 2) * 2) * 0.5
        const ty = Math.round((p.y - bh / 2) * 2) * 0.5
        const rot = Math.round(p.r * 10) * 0.1
        const sc = Math.round(p.s * 500) * 0.002
        const nextT = `translate3d(${tx}px,${ty}px,0) rotate(${rot}deg) scale(${sc})`
        if (tCache[idx] !== nextT) {
          tCache[idx] = nextT
          el.style.transform = nextT
        }
      }
      if (opCache[idx] !== opI) {
        opCache[idx] = opI
        el.style.opacity = opI === 1000 ? "1" : opI === 0 ? "0" : String(opI * 0.001)
      }
    }

        const flag = (el: HTMLElement | null, cls: string, on: boolean) => el && el.classList.toggle(cls, on)

        const wordSpans: HTMLElement[] = Array.from(refs.pin2.current?.querySelectorAll(".gj-sw") ?? [])
        const wordOpacityCache: number[] = new Array(wordSpans.length).fill(-1)
        let heroFoot: HTMLElement | null = null
        let layoutW = root.clientWidth
        let lastDocH = root.scrollHeight
        let isMobile = layoutW < 768
        let vh = window.innerHeight
        let rootTopAtZero = 0
        let s1Top = 0
        let oh1 = 0
        let h1 = 0
        let gateTop = 0
        let ohg = 0
        let hg = 0
        let maxGateShift = 0
        let s2Top = 0
        let oh2 = 0
        let h2 = 0
        let s3Top = 0
        let oh3 = 0
        let h3 = 0
        let bandsTop = 0
        let bandsH = 0
        let limeTop = 0
        let limeH = 0
        let limeHalfWidth = 1
        let stage2FolderW = 0
        let stage3BannerFullW = 1
        let stage3BannerFullH = 1
        let stage3WallTw = 0
        let stage3WallTh = 0
        let wallCache: { x: number; y: number; hidden: boolean }[] = []
        let prevTags1 = false
        let prevTags2 = false
        let prevShowIn = false
        let prevVisionIn = false
        let prevDoodled = false
        let prevCardOn = false
        let prevHtDone = false
        let prevHeroFootOp = ""
        let prevHtOp = ""
        let prevHtT = ""
        let prevHtPe = ""
        let prevWtDone = false
        let prevFdState = -1
        let prevArDone = false
        const wallOp: number[] = []
        const wallT: string[] = []
        let forceSync = true
        let prevP1 = -1
        let prevGateP = -1
        let prevGateShift = -1
        let prevP2 = -1
        let prevP3 = -1
        let prevBandPr = -1
        let prevSolid = false
        let lastFrameTs = -100

        // Batch all DOM reads first, then all DOM writes so init/resize never cause interleaved forced reflows
        const syncLayoutMetrics = () => {
          const sy = window.scrollY
          vh = window.innerHeight
          layoutW = root.clientWidth
          lastDocH = root.scrollHeight
          isMobile = layoutW < 768
          const w = layoutW

          rootTopAtZero = root.getBoundingClientRect().top + sy

          const st1 = refs.s1.current
          const pn1 = refs.pin1.current
          const ht = refs.heroText.current
          const htOffsetTop = ht ? ht.offsetTop : 0
          heroFoot = ht ? (ht.querySelector(".gj-hero-foot") as HTMLElement | null) : null
          if (st1 && pn1) {
            s1Top = st1.getBoundingClientRect().top + sy
            oh1 = st1.offsetHeight
            h1 = pn1.clientHeight
          }

          const gt = refs.gate.current
          const gpn = refs.gatePin.current
          const gtr = refs.gateTrack.current
          const gvp = gtr?.parentElement
          if (gt && gpn) {
            gateTop = gt.getBoundingClientRect().top + sy
            ohg = gt.offsetHeight
            hg = gpn.clientHeight
            maxGateShift = gtr && gvp ? Math.max(0, gtr.scrollWidth - gvp.clientWidth) : 0
          }

          const fd = refs.folder.current
          const st2 = refs.s2.current
          const pn2 = refs.pin2.current
          if (st2 && pn2) {
            s2Top = st2.getBoundingClientRect().top + sy
            oh2 = st2.offsetHeight
            h2 = pn2.clientHeight
          }

          const st3 = refs.s3.current
          const pn3 = refs.pin3.current
          if (st3 && pn3) {
            s3Top = st3.getBoundingClientRect().top + sy
            oh3 = st3.offsetHeight
            h3 = pn3.clientHeight
          }

          const bd = refs.bands.current
          if (bd) {
            const rb = bd.getBoundingClientRect()
            bandsTop = rb.top + sy
            bandsH = rb.height
          }

          const lm = refs.limeRef.current
          if (lm) {
            const rl = lm.getBoundingClientRect()
            limeTop = rl.top + sy
            limeH = rl.height
          }

          const tr = refs.limeTrack.current
          if (tr) limeHalfWidth = tr.scrollWidth / 2 || 1

          const pileBox = refs.pile.current
          if (pileBox) {
            pileW = pileBox.clientWidth
            pileH = pileBox.clientHeight
          }

          // Now perform all DOM writes in one pass
          if (heroFoot && pn1) {
            const f = fanPose(0, DECK, w, h1)
            heroFoot.style.top = (fanPose(3, DECK, w, h1).y + 141 * f.s + 26 - htOffsetTop).toFixed(1) + "px"
          }

          if (fd && pn2) {
            const f = folderBox(w, h2)
            stage2FolderW = f.w
            fd.style.left = f.x.toFixed(1) + "px"
            fd.style.top = f.y.toFixed(1) + "px"
            fd.style.width = f.w.toFixed(1) + "px"
            fd.style.height = (f.head + 2 * f.cell + f.gap + f.pad).toFixed(1) + "px"
          }

          if (st3 && pn3) {
            const initB = bannerRect(0, w, h3)
            const finalB = bannerRect(1, w, h3)
            stage3BannerFullW = Math.max(1, initB.w)
            stage3BannerFullH = Math.max(1, initB.h)
            const bn = refs.banner.current
            if (bn) {
              bn.style.left = "0px"
              bn.style.top = "0px"
              bn.style.width = stage3BannerFullW.toFixed(1) + "px"
              bn.style.height = stage3BannerFullH.toFixed(1) + "px"
              const ui = bn.querySelector(".gj-orange-ui") as HTMLElement | null
              if (ui) {
                const padX = Math.max(0, (stage3BannerFullW - finalB.w) / 2)
                const padY = Math.max(0, (stage3BannerFullH - finalB.h) / 2)
                ui.style.left = padX.toFixed(1) + "px"
                ui.style.right = padX.toFixed(1) + "px"
                ui.style.top = padY.toFixed(1) + "px"
                ui.style.bottom = padY.toFixed(1) + "px"
              }
            }
            const u3 = unitWH(w, h3)
            stage3WallTw = w < 768 ? w * 0.27 : 195 * u3
            stage3WallTh = stage3WallTw * (210 / 195)
            wallCache = refs.wall.current.map((el, k) => {
              const wp = wallPose(k, w, h3)
              if (el) {
                if (wp.hidden) {
                  el.style.display = "none"
                  el.style.opacity = "0"
                } else {
                  el.style.display = ""
                  el.style.width = stage3WallTw.toFixed(1) + "px"
                  el.style.height = stage3WallTh.toFixed(1) + "px"
                }
              }
              return wp
            })
          }

          if (bd && supportsViewTimeline) {
            if (refs.bandA.current) refs.bandA.current.style.transform = ""
            if (refs.bandB.current) refs.bandB.current.style.transform = ""
          }

          forceSync = true
        }

        syncLayoutMetrics()

        const frame = (now: number) => {
          raf = 0
          lastFrameTs = now
          const dt = Math.min(0.05, (now - lastT) / 1000)
          lastT = now
          const t = reduced ? 99 : (now - t0) / 1000
          const scrollY = window.scrollY
          const w = layoutW
          let again = false

          // Compute relative viewport offsets purely from cached layout metrics (0 DOM layout reads!)
          const rootTop = rootTopAtZero - scrollY

          const st1 = refs.s1.current
          const pn1 = refs.pin1.current
          const r1Top = s1Top - scrollY
          const r1Bottom = r1Top + oh1

          const gt = refs.gate.current
          const gpn = refs.gatePin.current
          const gtr = refs.gateTrack.current
          const rgTop = gateTop - scrollY
          const rgBottom = rgTop + ohg

          const st2 = refs.s2.current
          const pn2 = refs.pin2.current
          const r2Top = s2Top - scrollY
          const r2Bottom = r2Top + oh2

          const st3 = refs.s3.current
          const pn3 = refs.pin3.current
          const r3Top = s3Top - scrollY
          const r3Bottom = r3Top + oh3

          const bd = refs.bands.current
          const rbTop = bandsTop - scrollY
          const rbBottom = rbTop + bandsH

          const lm = refs.limeRef.current
          const rlTop = limeTop - scrollY
          const rlBottom = rlTop + limeH

          // Apply batched writes only for visible stages or settled boundaries
          const solid = rootTop < -40
          if (solid !== prevSolid || forceSync) {
            prevSolid = solid
            flag(refs.navRef.current, "gj-solid", solid)
          }

          // Stage 1: hero fan -> stack -> ecosystem staircase
          if (st1 && pn1 && oh1 > 0) {
            const p = r1Bottom < 0 ? 1 : r1Top > vh ? 0 : stageProgress(r1Top, oh1, h1)
            const introActive = ((t >= 0.35 && t <= 1.26) || (t >= 1.34 && t <= 2.38)) && r1Bottom >= -140
            if (introActive || Math.abs(p - prevP1) > 0.0004 || forceSync) {
              prevP1 = p
              const fanIn = easeInOut(seg(t, 1.35, 2.35))
              const k1 = easeInOut(seg(p, 0.06, 0.28))
              const fanAmt = fanIn * (1 - k1)
              const cy = lerp(h1 * (w < 768 ? 0.6 : 0.65), h1 * 0.8, easeInOut(seg(p, 0.1, 0.34)))
              const m2 = easeInOut(seg(p, 0.34, 0.46))
              stairPoseInto(poseA, 0, w, h1)
              const cx = lerp(w / 2, poseA.x, m2)
              const cyy = lerp(cy, poseA.y, m2)
              const rise = easeOut(seg(t, 0.35, 1.25))
              for (let i = 0; i < DECK; i++) {
                if (fanAmt <= 0.0001) {
                  stackPoseInto(poseCur, i, DECK, cx, cyy, w, h1)
                } else if (fanAmt >= 0.9999) {
                  fanPoseInto(poseCur, i, DECK, w, h1)
                } else {
                  stackPoseInto(poseA, i, DECK, cx, cyy, w, h1)
                  fanPoseInto(poseB, i, DECK, w, h1)
                  mixPoseInto(poseCur, poseA, poseB, fanAmt)
                }
                const ti = easeInOut(seg(p, 0.44 + i * 0.02, 0.62 + i * 0.02))
                if (ti > 0) {
                  stairPoseInto(poseC, i, w, h1)
                  mixPoseInto(poseCur, poseCur, poseC, ti)
                }
                if (i === DECK - 1 && t < 1.6) {
                  poseCur.y = lerp(h1 + 260, poseCur.y, rise)
                  poseCur.r = lerp(-32, poseCur.r, easeInOut(seg(t, 0.6, 1.6)))
                  poseCur.ry = lerp(0, poseCur.ry, rise)
                } else if (i < DECK - 1) {
                  poseCur.o = seg(t, 0.95, 1.15)
                }
                setPose(refs.deck.current[i], deckOp1, deckT1, i, poseCur, 260, 282)
              }
              const ht = refs.heroText.current
                const htDone = p > 0.36
                if (ht && (!htDone || !prevHtDone || forceSync)) {
                  prevHtDone = htDone
                  if (heroFoot) {
                    const nextFootOp = htDone ? "0" : (1 - seg(p, 0.03, 0.12)).toFixed(3)
                    if (nextFootOp !== prevHeroFootOp) {
                      prevHeroFootOp = nextFootOp
                      heroFoot.style.opacity = nextFootOp
                    }
                  }
                  if (htDone) {
                    if (prevHtOp !== "0") {
                      prevHtOp = "0"
                      ht.style.opacity = "0"
                    }
                    if (prevHtPe !== "none") {
                      prevHtPe = "none"
                      ht.style.pointerEvents = "none"
                    }
                  } else {
                    const a = easeInOut(seg(p, 0.04, 0.3))
                    const nextHtT = `translate3d(0,${(-a * h1 * 0.42).toFixed(1)}px,0)`
                    const nextHtOp = (1 - seg(p, 0.2, 0.34)).toFixed(3)
                    if (nextHtT !== prevHtT) {
                      prevHtT = nextHtT
                      ht.style.transform = nextHtT
                    }
                    if (nextHtOp !== prevHtOp) {
                      prevHtOp = nextHtOp
                      ht.style.opacity = nextHtOp
                    }
                    if (prevHtPe !== "") {
                      prevHtPe = ""
                      ht.style.pointerEvents = ""
                    }
                  }
                }
                const tags1 = t > 2.3 && p < 0.2
                if (tags1 !== prevTags1 || forceSync) {
                  prevTags1 = tags1
                  flag(pn1, "gj-tags1", tags1)
                }
                const tags2 = p > 0.68
                if (tags2 !== prevTags2 || forceSync) {
                  prevTags2 = tags2
                  flag(pn1, "gj-tags2", tags2)
                }
                const showIn = p > 0.4
                if (showIn !== prevShowIn || forceSync) {
                  prevShowIn = showIn
                  flag(refs.showText.current, "gj-in", showIn)
                }
              }
              if (introActive) again = true
            }

            // Gateway horizontal video row (scroll down glides continuously across all 3 cards)
            if (gt && gpn && gtr && ohg > 0) {
              const gp = rgBottom < 0 ? 1 : rgTop > vh ? 0 : stageProgress(rgTop, ohg, hg)
              if (Math.abs(gp - prevGateP) > 0.0004 || maxGateShift !== prevGateShift || forceSync) {
                prevGateP = gp
                prevGateShift = maxGateShift
                const tRow = seg(gp, 0.04, 0.96)
                gtr.style.transform = `translate3d(${(-tRow * maxGateShift).toFixed(1)}px,0,0)`
                const nextIdx = tRow < 0.34 ? 0 : tRow < 0.72 ? 1 : 2
                if (nextIdx !== lastGateSlide) {
                  lastGateSlide = nextIdx
                  gateSlideListenersRef.current.forEach((cb) => cb(nextIdx))
                }
              }
            }

            // Stage 2: inked paragraph + riffling deck -> staircase -> folder
            if (st2 && pn2 && oh2 > 0) {
              const p = r2Bottom < 0 ? 1 : r2Top > vh ? 0 : stageProgress(r2Top, oh2, h2)
              if (Math.abs(p - prevP2) > 0.0004 || forceSync) {
                const prevQ = seg(prevP2 < 0 ? 0 : prevP2, 0, 0.32)
                prevP2 = p
                const q = seg(p, 0, 0.32)
                const u = unitWH(w, h2)
                const cx = w < 768 ? w * 0.5 : w * 0.52
                const cy = w < 768 ? h2 * 0.3 : h2 * 0.33
                for (let j = 0; j < DECK2; j++) {
                  const order = Math.max(0, FOLDER_SLOT[j])
                  const fj = easeInOut(seg(p, 0.6 + order * 0.015, 0.78 + order * 0.015))
                  if (fj >= 0.9999 && j !== 1) {
                    folderPoseInto(poseCur, j, w, h2)
                  } else {
                    const tj = easeInOut(seg(p, 0.34 + j * 0.015, 0.52 + j * 0.015))
                    if (tj < 0.9999) {
                      const d = j - (DECK2 - 1) / 2
                      const lift = Math.max(0, Math.sin(clamp(q * 6 - (DECK2 - 1 - j) * 0.7, 0, 1) * Math.PI))
                      poseCur.x = cx + d * 7 * u + lift * 40 * u * (j % 2 ? 1 : -1)
                      poseCur.y = cy - d * 3 * u - lift * 70 * u
                      poseCur.s = (w < 768 ? 0.62 : 1.05) * u
                      poseCur.r = d * 5 + Math.sin(q * 7 + j) * 5 + lift * 12
                      poseCur.ry = -6
                      poseCur.o = j === 1 ? 0 : 1
                      if (tj > 0) {
                        stair2PoseInto(poseB, j, w, h2)
                        mixPoseInto(poseCur, poseCur, poseB, tj)
                      }
                    } else {
                      stair2PoseInto(poseCur, j, w, h2)
                    }
                    if (j === 1) poseCur.o = seg(p, 0.36, 0.46) * (1 - seg(p, 0.58, 0.66))
                    if (fj > 0 && j !== 1) {
                      folderPoseInto(poseC, j, w, h2)
                      mixPoseInto(poseCur, poseCur, poseC, fj)
                    }
                  }
                  setPose(refs.deck2.current[j], deckOp2, deckT2, j, poseCur, 230, j === 1 ? 280 : 230)
                }
if (q !== prevQ || forceSync) {
  for (let i = 0; i < wordSpans.length; i++) {
    const op = inkAt(reduced ? 1 : q, i, wordSpans.length)
    if (Math.abs(op - wordOpacityCache[i]) > 0.008 || forceSync) {
      wordOpacityCache[i] = op
      wordSpans[i].style.opacity = op.toFixed(3)
    }
  }
}
const wt = refs.whether.current
  const wtDone = p > 0.42
  if (wt && (!wtDone || !prevWtDone || forceSync)) {
    prevWtDone = wtDone
    if (wtDone) {
      wt.style.opacity = "0"
      wt.style.pointerEvents = "none"
    } else {
      const a = seg(p, 0.3, 0.4)
      wt.style.opacity = (1 - a).toFixed(3)
      wt.style.transform = `translate3d(0,${(-a * 60).toFixed(1)}px,0)`
      wt.style.pointerEvents = ""
    }
  }
  const fd = refs.folder.current
  if (fd && stage2FolderW > 0) {
    const a = easeOut(seg(p, 0.6, 0.74))
    const fdState = a <= 0 ? 0 : a >= 1 ? 2 : 1
    if (fdState !== 0 || prevFdState !== 0 || forceSync) {
      if (fdState !== 2 || prevFdState !== 2 || forceSync) {
        fd.style.opacity = a === 1 ? "1" : a === 0 ? "0" : a.toFixed(3)
        fd.style.transform = `translate3d(0,${((1 - a) * 40).toFixed(1)}px,0)`
      }
    }
    prevFdState = fdState
  }
  const visionIn = p > 0.66
  if (visionIn !== prevVisionIn || forceSync) {
    prevVisionIn = visionIn
    flag(refs.vision.current, "gj-in", visionIn)
  }
  const doodled = p > 0.7
  if (doodled !== prevDoodled || forceSync) {
    prevDoodled = doodled
    flag(pn2, "gj-doodled", doodled)
  }
}
      }

// Stage 3: banner shrinks into center of mentor & learner wall via pure GPU transform + clip-path
if (st3 && pn3 && oh3 > 0) {
  const p = r3Bottom < 0 ? 1 : r3Top > vh ? 0 : stageProgress(r3Top, oh3, h3)
  if (Math.abs(p - prevP3) > 0.0004 || forceSync) {
    const prevBannerPhase = prevP3 < 0.52
    prevP3 = p
    const bn = refs.banner.current
    if (bn && (p < 0.52 || prevBannerPhase || forceSync)) {
      const b = bannerRect(p, w, h3)
      const cx = b.x + b.w / 2
      const cy = b.y + b.h / 2
      const padX = Math.max(0, (stage3BannerFullW - b.w) / 2)
      const padY = Math.max(0, (stage3BannerFullH - b.h) / 2)
      const clipVal = `inset(${padY.toFixed(1)}px ${padX.toFixed(1)}px ${padY.toFixed(1)}px ${padX.toFixed(1)}px round ${b.rad.toFixed(1)}px)`
      bn.style.transform = `translate3d(${(cx - stage3BannerFullW / 2).toFixed(1)}px,${(cy - stage3BannerFullH / 2).toFixed(1)}px,0)`
      bn.style.clipPath = clipVal
        ; (bn.style as CSSStyleDeclaration & { webkitClipPath?: string }).webkitClipPath = clipVal
    }
    const cardOn = p > 0.52
    if (cardOn !== prevCardOn || forceSync) {
      prevCardOn = cardOn
      flag(pn3, "gj-card-on", cardOn)
    }
    const ar = refs.appRow.current
    const arDone = p > 0.32
    if (ar && (!arDone || !prevArDone || forceSync)) {
      prevArDone = arDone
      if (arDone) {
        ar.style.opacity = "0"
      } else {
        ar.style.transform = `translate3d(-50%,${(-seg(p, 0, 0.4) * h3 * 0.4).toFixed(1)}px,0)`
        ar.style.opacity = (1 - seg(p, 0.12, 0.32)).toFixed(3)
      }
    }
    const tw = stage3WallTw
    const th = stage3WallTh
    const wallEls = refs.wall.current
    for (let k = 0; k < wallEls.length; k++) {
      const el = wallEls[k]
      if (!el) continue
      const wp = wallCache[k]
      if (!wp || wp.hidden) continue
      const a = easeOut(seg(p, 0.35 + (k % 5) * 0.03, 0.55 + (k % 5) * 0.03))
      const opI = a <= 0.002 ? 0 : a >= 0.998 ? 1000 : Math.round(a * 1000)
      if (opI === 0 && wallOp[k] === 0 && !forceSync) continue
      if (opI > 0) {
        const dx = (wp.x - w / 2) * (1 - a) * 0.5
        const dy = (wp.y - h3 * 0.53) * (1 - a) * 0.5
        const tx = Math.round((wp.x - tw / 2 + dx) * 2) * 0.5
        const ty = Math.round((wp.y - th / 2 + dy) * 2) * 0.5
        const sc = Math.round((0.7 + 0.3 * a) * 250) * 0.004
        const nextT = `translate3d(${tx}px,${ty}px,0) scale(${sc})`
        if (wallT[k] !== nextT) {
          wallT[k] = nextT
          el.style.transform = nextT
        }
      }
      if (wallOp[k] !== opI || forceSync) {
        wallOp[k] = opI
        el.style.opacity = opI === 1000 ? "1" : opI === 0 ? "0" : String(opI * 0.001)
      }
    }
  }
}

// Feature bands drift apart with scroll (native compositor view-timeline when supported, JS fallback otherwise)
if (bd && bandsH > 0 && !supportsViewTimeline) {
  const pr = rbBottom < 0 ? 1 : rbTop > vh ? 0 : clamp((vh - rbTop) / (vh + bandsH))
  if (Math.abs(pr - prevBandPr) > 0.0005 || forceSync) {
    prevBandPr = pr
    const u = unit(w)
    if (refs.bandA.current) refs.bandA.current.style.transform = `translate3d(${(40 * u - pr * 420 * u).toFixed(1)}px,0,0)`
    if (refs.bandB.current) refs.bandB.current.style.transform = `translate3d(${(-380 * u + pr * 420 * u).toFixed(1)}px,0,0)`
  }
}

// Lime marquee & hoop simulation (pause physics & RAF whenever offscreen)
let shouldDrawPile = false
let limeNear = false
if (lm && limeH > 0) {
  limeNear = rlBottom >= -80 && rlTop <= vh + 80
  const tr = refs.limeTrack.current
  if (tr && (limeNear || forceSync)) {
    const x = (((scrollY * 0.6 + (reduced ? 0 : t * 40)) % limeHalfWidth) + limeHalfWidth) % limeHalfWidth
    tr.style.transform = `translate3d(${(-x).toFixed(1)}px,0,0)`
    if (!reduced && rlBottom > 0 && rlTop < vh) again = true
  }
  if (rlTop < vh * 0.7 && rlBottom > 0 && !sim.started) {
    startPile()
    shouldDrawPile = true
  }
}
if (sim.on && limeNear) {
  const sub = isMobile ? 2 : 4
  const hoopGeom = sim.hoop ?? getHoopGeometry(sim.W, sim.H)
  let deltaScore = 0
  for (let k = 0; k < sub; k++) deltaScore += stepBalls(sim.bs, sim.W, sim.H, dt / sub, 2600, hoopGeom)
  if (deltaScore > 0) {
    hoopListenersRef.current.forEach((cb) => cb(deltaScore))
  }
  shouldDrawPile = true
  if (settled(sim.bs) && sim.bs.every((b) => b.y > 0)) sim.on = false
  else again = true
}
if (sim.started && shouldDrawPile) drawPile()

forceSync = false
if (again) raf = requestAnimationFrame(frame)
    }

const kick = () => {
  if (!raf) raf = requestAnimationFrame(frame)
}
// Run scroll-linked transforms immediately in the same vsync frame (eliminates 1-2 frame scroll->rAF phase lag)
const onScroll = () => {
  const now = performance.now()
  if (now - lastFrameTs >= 4) {
    if (raf) {
      cancelAnimationFrame(raf)
      raf = 0
    }
    frame(now)
  } else {
    kick()
  }
}
kick()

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
    for (const e of es) {
      if (e.isIntersecting) {
        ;(e.target as HTMLElement).classList.add("gj-in")
        io.unobserve(e.target)
      }
    }
  },
  { rootMargin: "0px 0px 80px 0px", threshold: 0.01 },
)
root.querySelectorAll("[data-rv]").forEach((el) => io.observe(el))

const onResize = () => {
  // Ignore iOS Safari toolbar collapse/expand height-only resizes while scrolling
  if (root.clientWidth === layoutW) return
  syncLayoutMetrics()
  if (sim.started && pileW > 0 && pileH > 0) {
    sim.W = pileW
    sim.H = pileH
    sim.hoop = getHoopGeometry(sim.W, sim.H)
    sim.on = true
  }
  kick()
}
if (document.fonts && document.fonts.status !== "loaded") {
  document.fonts.ready.then(() => {
    if (root.scrollHeight !== lastDocH) {
      lastDocH = root.scrollHeight
      syncLayoutMetrics()
    }
  })
}
const riseTimer = reduced ? 0 : window.setTimeout(kick, 355)
const fanTimer = reduced ? 0 : window.setTimeout(kick, 1355)
const tagTimer = reduced ? 0 : window.setTimeout(kick, 2310)
window.addEventListener("scroll", onScroll, { passive: true })
window.addEventListener("resize", onResize)
mq.addEventListener("change", onMq)
const heroIn = window.setTimeout(() => refs.heroText.current?.classList.add("gj-in"), reduced ? 0 : 150)

return () => {
  cancelAnimationFrame(raf)
  window.clearTimeout(heroIn)
  window.clearTimeout(riseTimer)
  window.clearTimeout(fanTimer)
  window.clearTimeout(tagTimer)
  io.disconnect()
  pileEl?.removeEventListener("pointerdown", onPileDown)
  pileEl?.removeEventListener("pointermove", onPileMove)
  pileEl?.removeEventListener("pointerup", onPileUp)
  pileEl?.removeEventListener("pointercancel", onPileUp)
  window.removeEventListener("scroll", onScroll)
  window.removeEventListener("resize", onResize)
  mq.removeEventListener("change", onMq)
}
  }, [])

return { refs, subscribeGateSlide, subscribeHoopScore, scrollToGateSlide }
}
