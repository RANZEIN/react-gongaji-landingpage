export type PhoneMockupTone = "gongaji" | "qursus"

export interface PhoneMockupProps {
  src: string
  alt: string
  tone?: PhoneMockupTone
  badge?: string
  meta?: string
}

export function PhoneMockup({ src, alt, tone = "gongaji", badge, meta }: PhoneMockupProps) {
  return (
    <div className={`gj-bphone-stage is-${tone}`}>
      {badge || meta ? (
        <div className="gj-bphone-bar" aria-hidden="true">
          {badge ? <span className="gj-bphone-pill">{badge}</span> : <span />}
          {meta ? <span className="gj-bphone-meta">{meta}</span> : null}
        </div>
      ) : null}

      <div className="gj-bphone-device">
        <span className="gj-bphone-island" aria-hidden="true" />
        <div className="gj-bphone-screen">
          <img src={src} alt={alt} width={471} height={1024} loading="lazy" draggable={false} />
        </div>
      </div>
    </div>
  )
}

