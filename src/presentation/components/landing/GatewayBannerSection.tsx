"use client"

import { useEffect, useRef, useState } from "react"
import { GATEWAY_SLIDES } from "@/infrastructure/content/landingContent"
import { StackedEmptyState } from "@/presentation/components/ui/EmptyState"
import { ICON, Svg } from "@/presentation/components/ui/Icon"
import { RevealWords } from "@/presentation/components/ui/RevealWords"

export interface GatewayBannerSectionProps {
  asset: (rel: string) => string
}

export function GatewayBannerSection({ asset }: GatewayBannerSectionProps) {
  const [slide, setSlide] = useState(0)
  const [watchVideo, setWatchVideo] = useState(true)
  const gateVideoRef = useRef<HTMLVideoElement | null>(null)
  const activeSlide = GATEWAY_SLIDES[slide]

  useEffect(() => {
    const vid = gateVideoRef.current
    if (!watchVideo || !vid) return
    vid.muted = true
    vid.play().catch(() => {})
  }, [watchVideo, slide])

  return (
    <section className="gj-sec gj-gate" aria-label="Sorotan Ekosistem">
      <div className="gj-wrap">
        <div data-rv className="gj-gate-head">
          <p className="gj-eyebrow">
            <RevealWords parts={["SEKILAS EKOSISTEM GONGAJI"]} />
          </p>
          <h2 className="gj-h2">
            <RevealWords parts={["Dari aplikasi ibadah,", "\n", "ke kelas & aksi peduli."]} at={3} />
          </h2>
          <span className="gj-tag gj-ink gj-pop gj-t5">50rb+ Download</span>
        </div>
        <div className="gj-banner" data-rv>
          {watchVideo && activeSlide.video ? (
            <video
              key={activeSlide.video}
              ref={gateVideoRef}
              src={asset(activeSlide.video)}
              poster={activeSlide.path ? asset(activeSlide.path) : undefined}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="gj-banner-vid"
              style={{ objectPosition: slide === 0 ? "50% 50%" : "50% 25%" }}
            />
          ) : activeSlide.path ? (
            GATEWAY_SLIDES.map((item, i) =>
              item.path ? (
                <img
                  key={`${item.badge}-${item.path}`}
                  src={asset(item.path)}
                  alt={i === slide ? item.alt : ""}
                  className={i === slide ? "on" : ""}
                  width={1400}
                  height={560}
                  draggable={false}
                />
              ) : null,
            )
          ) : (
            <div className="gj-dq-banner-wrap">
              <StackedEmptyState
                tone="dark"
                icon="video"
                badge="Video Segera Hadir"
                title="Video Profil DonasiQu Belum Tersedia"
                description="Dokumentasi penyaluran mushaf, guru ngaji, & program wakaf bersama Qubba Foundation sedang dipersiapkan."
                stackTag="Segera Hadir"
                action={
                  <a className="gj-dq-btn" href="#donasiqu">
                    Status DonasiQu →
                  </a>
                }
              />
            </div>
          )}
          <div className="gj-banner-scrim" aria-hidden="true" />
          <span className="gj-switch" aria-hidden="true">
            <i />
            <i />
          </span>
          <span className="gj-slide-meta">
            <b>{activeSlide.badge}</b>
            <small>{activeSlide.caption}</small>
          </span>
          <span className="gj-more" aria-hidden="true">
            <Svg d={ICON.dots} size={18} stroke={3} />
          </span>
          {activeSlide.video ? (
            <button type="button" className="gj-watch" onClick={() => setWatchVideo((v) => !v)} aria-pressed={watchVideo}>
              <Svg d={watchVideo ? ICON.pause : ICON.play} size={9} fill="currentColor" stroke={0} />
              {watchVideo ? "Tutup Video" : "Tonton Video"}
            </button>
          ) : (
            <span className="gj-watch is-empty" aria-disabled="true">
              Video Belum Tersedia
            </span>
          )}
          <div className="gj-arrows">
            <button
              type="button"
              aria-label="Sorotan sebelumnya"
              onClick={() => setSlide((s) => (s + GATEWAY_SLIDES.length - 1) % GATEWAY_SLIDES.length)}
            >
              <Svg d={ICON.left} size={12} stroke={2} />
            </button>
            <button
              type="button"
              aria-label="Sorotan berikutnya"
              onClick={() => setSlide((s) => (s + 1) % GATEWAY_SLIDES.length)}
            >
              <Svg d={ICON.right} size={12} stroke={2} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

