"use client"

import { useEffect, useRef, useState, type RefObject } from "react"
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
  slide: number
  onSelectSlide: (index: number) => void
}

export function GatewayBannerSection({
  height,
  asset,
  gateRef,
  gatePinRef,
  gateTrackRef,
  slide,
  onSelectSlide,
}: GatewayBannerSectionProps) {
  const [watchVideo, setWatchVideo] = useState(true)
  const [inView, setInView] = useState(true)
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])

  // Only decode the active slide video while the banner is near the viewport
  useEffect(() => {
    const el = gateRef.current
    if (!el || typeof IntersectionObserver === "undefined") return
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "240px 0px", threshold: 0 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [gateRef])

  useEffect(() => {
    videoRefs.current.forEach((vid, i) => {
      if (!vid) return
      if (watchVideo && inView && i === slide) {
        vid.muted = true
        vid.play().catch(() => { })
      } else {
        vid.pause()
      }
    })
  }, [watchVideo, inView, slide])

  return (
    <section
      ref={gateRef}
      className="gj-sec gj-gate gj-gate-stage"
      style={{ height: `calc(${height} * 2.8)` }}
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
              const isActive = i === slide
              return (
                <article
                  key={item.badge}
                  className={"gj-gate-slide" + (isActive ? " is-active" : "") + (!slideHasMedia ? " is-empty-slide" : "")}
                >
                  {watchVideo && item.video ? (
                    <video
                      ref={(el) => {
                        videoRefs.current[i] = el
                      }}
                      src={asset(item.video)}
                      poster={item.path ? asset(item.path) : undefined}
                      autoPlay={isActive}
                      loop
                      muted
                      playsInline
                      preload={i === 0 ? "auto" : "metadata"}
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
                      // action={
                      //   <a className="gj-btn" href="#donasiqu">
                      //     Lihat Status DonasiQu →
                      //   </a>
                      // }
                      />
                    </div>
                  )}

                  {slideHasMedia ? <div className="gj-banner-scrim" aria-hidden="true" /> : null}

                  <div className="gj-slide-foot">
                    <span className="gj-slide-meta">
                      <b>{item.badge}</b>
                      <small>{item.caption}</small>
                    </span>
                    {item.video ? (
                      <button
                        type="button"
                        className="gj-watch"
                        onClick={() => setWatchVideo((v) => !v)}
                        aria-pressed={watchVideo}
                      >
                        <Svg d={watchVideo ? ICON.pause : ICON.play} size={9} fill="currentColor" stroke={0} />
                        {watchVideo ? "Tutup Video" : "Tonton Video"}
                      </button>
                    ) : (
                      <span className="gj-watch is-empty" aria-disabled="true">
                        Cuplikan Disiapkan
                      </span>
                    )}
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
                type="button"
                role="tab"
                aria-selected={i === slide}
                aria-label={item.badge}
                className={i === slide ? "on" : ""}
                onClick={() => onSelectSlide(i)}
              />
            ))}
          </div>
          <div className="gj-arrows">
            <button
              type="button"
              aria-label="Sorotan sebelumnya"
              onClick={() => onSelectSlide((slide + GATEWAY_SLIDES.length - 1) % GATEWAY_SLIDES.length)}
            >
              <Svg d={ICON.left} size={12} stroke={2} />
            </button>
            <button
              type="button"
              aria-label="Sorotan berikutnya"
              onClick={() => onSelectSlide((slide + 1) % GATEWAY_SLIDES.length)}
            >
              <Svg d={ICON.right} size={12} stroke={2} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

