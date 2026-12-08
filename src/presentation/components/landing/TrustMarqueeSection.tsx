"use client"

import { useEffect, useRef } from "react"
import { PARTNER_LOGOS } from "@/infrastructure/content/landingContent"
import { RevealWords } from "@/presentation/components/ui/RevealWords"

export interface TrustMarqueeSectionProps {
  asset: (rel: string) => string
}

export function TrustMarqueeSection({ asset }: TrustMarqueeSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sec = sectionRef.current
    const track = trackRef.current
    if (!sec || !track || typeof IntersectionObserver === "undefined") return
    track.style.animationPlayState = "paused"
    const io = new IntersectionObserver(
      ([entry]) => {
        track.style.animationPlayState = entry.isIntersecting ? "running" : "paused"
      },
      { rootMargin: "120px 0px", threshold: 0 },
    )
    io.observe(sec)
    return () => io.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="gj-sec gj-trust" aria-label="Partner Kami">
      <div className="gj-wrap" data-rv>
        <div className="gj-trust-head">
          <div>
            <p className="gj-eyebrow">
              <RevealWords parts={["PARTNER KAMI ·", ["KOLABORASI KEBAIKAN", "gj-purplew"]]} />
            </p>
            <h2 className="gj-h2">
              <RevealWords parts={["Bersinergi bersama", "\n", "mitra terpercaya."]} at={2} />
            </h2>
          </div>
          <p className="gj-small gj-trust-desc gj-late">
            Gongaji bermitra dengan lembaga pendidikan Al-Qur’an dan filantropi Islam untuk memperluas akses belajar mengaji serta penyaluran kebaikan yang amanah.
          </p>
        </div>
      </div>

      <div className="gj-wrap">
        <div className="gj-logos" aria-label="Daftar partner Gongaji">
          <div ref={trackRef} className="gj-logos-track">
            {[0, 1].map((half) => (
              <div key={half} className="gj-logos-half" aria-hidden={half === 1}>
                {PARTNER_LOGOS.map((partner) => (
                  <article key={`${half}-${partner.id}`} className="gj-partner-card">
                    <div className="gj-partner-logo">
                      <img
                        src={asset(partner.path)}
                        alt={half === 0 ? `${partner.name} — ${partner.detail}` : ""}
                        width={partner.width}
                        height={partner.height}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                      />
                    </div>
                    <div className="gj-partner-meta">
                      <small>{partner.role}</small>
                      <b>{partner.name}</b>
                      <span>{partner.detail}</span>
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
