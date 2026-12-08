"use client"

import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react"
import { GATEWAY_SLIDES } from "@/infrastructure/content/landingContent"
import { StackedEmptyState } from "@/presentation/components/ui/EmptyState"
import { ICON, Svg } from "@/presentation/components/ui/Icon"
import { RevealWords } from "@/presentation/components/ui/RevealWords"

export interface GatewayBannerSectionProps {
  height: string
  asset: (rel: string) => string
  gateRef: RefObject<HTMLElement>
  gatePinRef: RefObject<HTMLDivElement>
  gateTrackRef: RefObject<HTMLDivElement>
  subscribeSlide: (cb: (index: number) => void) => () => void
  onSelectSlide: (index: number) => void
}

export function GatewayBannerSection({
  height,
  asset,
  gateRef,
  gatePinRef,
  gateTrackRef,
  subscribeSlide,
  onSelectSlide,
}: GatewayBannerSectionProps) {
  const [isMobileView, setIsMobileView] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 1024px)").matches : false,
  )
  const slideIdxRef = useRef(0)
  const inViewRef = useRef(false)
  const slideRefs = useRef<(HTMLElement | null)[]>([])
  const dotRefs = useRef<(HTMLButtonElement | null)[]>([])
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1024px)")
    const onChange = () => setIsMobileView(mq.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  useEffect(() => {
    let playTimer = 0

    const syncActiveDom = (nextIdx: number) => {
      slideIdxRef.current = nextIdx
      slideRefs.current.forEach((el, i) => el?.classList.toggle("is-active", i === nextIdx))
      dotRefs.current.forEach((el, i) => {
        if (!el) return
        const active = i === nextIdx
        el.classList.toggle("on", active)
        el.setAttribute("aria-selected", active ? "true" : "false")
      })
      window.clearTimeout(playTimer)
      videoRefs.current.forEach((vid, i) => {
        if (!vid) return
        if (!inViewRef.current || i !== nextIdx) {
          if (!vid.paused) vid.pause()
        }
      })
      if (inViewRef.current) {
        const activeVid = videoRefs.current[nextIdx]
        if (activeVid) {
          playTimer = window.setTimeout(() => {
            if (!inViewRef.current || slideIdxRef.current !== nextIdx) return
            activeVid.muted = true
            if (activeVid.paused) activeVid.play().catch(() => { })
          }, 90)
        }
      }
    }

    const unsub = subscribeSlide(syncActiveDom)
    const el = gateRef.current
    if (!el || typeof IntersectionObserver === "undefined") {
      return () => {
        window.clearTimeout(playTimer)
        unsub()
      }
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting
        syncActiveDom(slideIdxRef.current)
      },
      { rootMargin: "0px", threshold: 0 },
    )
    io.observe(el)
    return () => {
      window.clearTimeout(playTimer)
      io.disconnect()
      unsub()
    }
  }, [gateRef, subscribeSlide])

  return (
    <section
      ref={gateRef}
      className="gj-sec gj-gate gj-gate-stage"
      style={{ ["--gj-vh" as string]: height } as CSSProperties}
      aria-label="Sorotan Ekosistem"
    >
      <div ref={gatePinRef} className="gj-pin gj-gate-pin" style={{ height }}>
        <div className="gj-wrap gj-gate-head-wrap">
          <div data-rv className="gj-gate-head">
            <p className="gj-eyebrow">
              <RevealWords parts={["SEKILAS EKOSISTEM GONGAJI"]} />
            </p>
            <h2 className="gj-h2">
              <RevealWords parts={["Dari aplikasi ibadah,", "\n", "ke kelas & aksi peduli."]} at={3} />
            </h2>
            <span className="gj-tag gj-ink gj-pop gj-t5">50rb+ Unduhan</span>
          </div>
        </div>

        <div className="gj-gate-viewport" data-rv>
          <div ref={gateTrackRef} className="gj-gate-track">
            {GATEWAY_SLIDES.map((item, i) => {
              const slideHasMedia = Boolean(item.video || item.path)
              const isActive = i === 0
              return (
                <article
                  key={item.badge}
                  ref={(el) => {
                    slideRefs.current[i] = el
                  }}
                  className={"gj-gate-slide" + (isActive ? " is-active" : "") + (!slideHasMedia ? " is-empty-slide" : "")}
                >
                  {item.video ? (
                    <video
                      ref={(el) => {
                        videoRefs.current[i] = el
                      }}
                      src={asset(
                        isMobileView && item.video === "media/gongaji-fitur-demo-v4.mp4"
                          ? "media/gongaji-fitur-demo-mobile.mp4"
                          : item.video,
                      )}
                      poster={item.path ? asset(item.path) : undefined}
                      loop
                      muted
                      playsInline
                      preload={i === 0 ? "metadata" : "none"}
                      className="gj-banner-vid"
                      style={{ objectPosition: i === 0 ? "50% 50%" : "50% 25%" }}
                    />
                  ) : item.path ? (
                    <img
                      src={asset(item.path)}
                      alt={item.alt}
                      className="on"
                      width={1400}
                      height={560}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                    />
                  ) : (
                    <div className="gj-dq-banner-wrap">
                      <StackedEmptyState
                        icon="video"
                        badge="Dalam Persiapan"
                        title="Video Profil DonasiQu Segera Hadir"
                        description="Cuplikan penyaluran mushaf, kafalah guru ngaji, dan program wakaf bersama Qubba Foundation sedang disiapkan."
                        topics={["Wakaf Mushaf", "Guru Ngaji", "Kemanusiaan"]}
                        stackTag="DonasiQu"
                      />
                    </div>
                  )}

                  {slideHasMedia ? <div className="gj-banner-scrim" aria-hidden="true" /> : null}

                  <div className="gj-slide-foot">
                    <span className="gj-slide-meta">
                      <b>{item.badge}</b>
                      <small>{item.caption}</small>
                    </span>
                  </div>
                </article>
              )
            })}
          </div>
        </div>

        <div className="gj-wrap gj-gate-bar">
          <div className="gj-gate-dots" role="tablist" aria-label="Pilih sorotan">
            {GATEWAY_SLIDES.map((item, i) => (
              <button
                key={item.badge}
                ref={(el) => {
                  dotRefs.current[i] = el
                }}
                type="button"
                role="tab"
                aria-selected={i === 0}
                aria-label={item.badge}
                className={i === 0 ? "on" : ""}
                onClick={() => onSelectSlide(i)}
              />
            ))}
          </div>
          <div className="gj-arrows">
            <button
              type="button"
              aria-label="Sorotan sebelumnya"
              onClick={() => onSelectSlide((slideIdxRef.current + GATEWAY_SLIDES.length - 1) % GATEWAY_SLIDES.length)}
            >
              <Svg d={ICON.left} size={12} stroke={2} />
            </button>
            <button
              type="button"
              aria-label="Sorotan berikutnya"
              onClick={() => onSelectSlide((slideIdxRef.current + 1) % GATEWAY_SLIDES.length)}
            >
              <Svg d={ICON.right} size={12} stroke={2} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

