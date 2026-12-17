"use client"

import { useEffect, useRef, useState, type CSSProperties, type MutableRefObject, type RefObject } from "react"
import { QURSUS_FEATURED_MENTOR, WALL_ASSETS } from "@/infrastructure/content/landingContent"
import { ICON, Svg } from "@/presentation/components/ui/Icon"

export interface QursusSectionProps {
  height: string
  asset: (rel: string) => string
  s3Ref: RefObject<HTMLElement>
  pin3Ref: RefObject<HTMLDivElement>
  appRowRef: RefObject<HTMLDivElement>
  bannerRef: RefObject<HTMLDivElement>
  wallRefs: MutableRefObject<(HTMLDivElement | null)[]>
}

export function QursusSection({
  height,
  asset,
  s3Ref,
  pin3Ref,
  appRowRef,
  bannerRef,
  wallRefs,
}: QursusSectionProps) {
  const [liked, setLiked] = useState(false)
  const videoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    const vid = videoRef.current
    const container = s3Ref.current
    if (!vid) return
    vid.muted = true

    if (!container || typeof IntersectionObserver === "undefined") {
      vid.play().catch(() => { })
      return
    }

    let playTimer = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        window.clearTimeout(playTimer)
        if (entry.isIntersecting) {
          playTimer = window.setTimeout(() => {
            if (vid.paused) vid.play().catch(() => { })
          }, 90)
        } else if (!vid.paused) {
          vid.pause()
        }
      },
      { rootMargin: "0px", threshold: 0 },
    )
    io.observe(container)
    return () => {
      window.clearTimeout(playTimer)
      io.disconnect()
    }
  }, [s3Ref])

  return (
    <section
      ref={s3Ref}
      id="qursus"
      className="gj-stage gj-stage-s3"
      style={{ ["--gj-vh" as string]: height } as CSSProperties}
      aria-label="Qursus by Gongaji"
    >
      <div ref={pin3Ref} className="gj-pin" style={{ height }}>
        <div ref={appRowRef} className="gj-lead">
          <p className="gj-eyebrow">
            KELAS MENGAJI TERBIMBING · <span className="gj-orangew">QURSUS BY GONGAJI</span>
          </p>
          <h2 className="gj-h2 gj-center">
            Ingin belajar ngaji
            <br />
            dibimbing pengajar?
          </h2>
          <p className="gj-small gj-center">
            Belajar dalam kelas live grup kecil 5–8 peserta berjenjang (Pemula 1 – Mahir 2), dengan kelas terpisah bagi ikhwan &amp; akhwat.
          </p>
        </div>

        {WALL_ASSETS.map((item, i) =>
          item.path ? (
            <div
              key={item.path + i}
              ref={(el) => {
                wallRefs.current[i] = el
              }}
              className="gj-wall"
              style={{ backgroundColor: item.bg }}
              aria-hidden="true"
            >
              <img src={asset(item.path)} alt="" width={195} height={210} className="gj-portrait" loading="lazy" decoding="async" />
            </div>
          ) : null,
        )}

        <div ref={bannerRef} className="gj-orange">
          <video
            ref={videoRef}
            src={asset(QURSUS_FEATURED_MENTOR.video)}
            poster={asset(QURSUS_FEATURED_MENTOR.avatar)}
            loop
            muted
            playsInline
            preload="metadata"
            aria-label="Cuplikan video pengajar Qursus saat membimbing kelas mengaji daring"
          />
          <div className="gj-orange-scrim" aria-hidden="true" />
          <div className="gj-orange-ui">
            <span className="gj-tag gj-redtag gj-t10">@gongaji.official</span>
            <button
              type="button"
              className={"gj-like" + (liked ? " on" : "")}
              aria-pressed={liked}
              onClick={() => setLiked((l) => !l)}
            >
              <Svg d={ICON.heart} size={10} fill={liked ? "currentColor" : "none"} stroke={2} />
              {liked ? "Disukai" : "Suka"}
            </button>
            <div className="gj-by">
              <div className="gj-by-head">
                <img
                  src={asset(QURSUS_FEATURED_MENTOR.avatar)}
                  alt={QURSUS_FEATURED_MENTOR.name}
                  width={36}
                  height={36}
                  loading="lazy"
                  decoding="async"
                />
                <div className="gj-by-title">
                  <b>{QURSUS_FEATURED_MENTOR.name}</b>
                  <span className="gj-by-role">{QURSUS_FEATURED_MENTOR.badge}</span>
                </div>
              </div>
              <div className="gj-by-tags">
                {QURSUS_FEATURED_MENTOR.highlights.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <p className="gj-by-meta">{QURSUS_FEATURED_MENTOR.summary}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
