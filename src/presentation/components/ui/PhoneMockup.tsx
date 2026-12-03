import type { ReactNode } from "react"

export type PhoneMockupTone = "gongaji" | "qursus"

export interface IPhoneFrameProps {
  children: ReactNode
  className?: string
  croppedBottom?: boolean
  darkScreen?: boolean
  islandSize?: "xs" | "sm" | "md"
}

/** Realistic titanium iPhone frame with Dynamic Island, side buttons, and home indicator. */
export function IPhoneFrame({
  children,
  className = "",
  croppedBottom = false,
  darkScreen = false,
  islandSize = "md",
}: IPhoneFrameProps) {
  return (
    <div
      className={[
        "gj-iphone",
        croppedBottom ? "is-cropped" : "",
        darkScreen ? "is-dark" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span className={`gj-iphone-island is-${islandSize}`} aria-hidden="true" />
      <div className="gj-iphone-screen">{children}</div>
      {!croppedBottom ? <span className="gj-iphone-homebar" aria-hidden="true" /> : null}
    </div>
  )
}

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

      <IPhoneFrame className="gj-bphone-device" croppedBottom>
        <img src={src} alt={alt} width={471} height={1024} loading="lazy" decoding="async" draggable={false} />
      </IPhoneFrame>
    </div>
  )
}

