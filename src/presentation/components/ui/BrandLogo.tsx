import { GONGAJI_LOGO } from "@/infrastructure/content/landingContent"

export function BrandLogo({ dark = false }: { dark?: boolean }) {
  const markFill = dark ? "#FFFFFF" : "#5145B9"
  const wordFill = dark ? "#FFFFFF" : "#191919"

  return (
    <svg viewBox="38 33 358 82" height={24} role="img" aria-label="Gongaji" className="gj-brand-svg">
      <path d={GONGAJI_LOGO.markPath} fill={markFill} fillRule="evenodd" style={{ transition: "fill .25s ease" }} />
      {GONGAJI_LOGO.wordmarkPaths.map((path, i) => (
        <path key={i} d={path} fill={wordFill} style={{ transition: "fill .25s ease" }} />
      ))}
    </svg>
  )
}

export function GongajiMarkIcon({ size = 16 }: { size?: number }) {
  return (
    <svg viewBox="38 33 84 82" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d={GONGAJI_LOGO.markPath} fillRule="evenodd" />
    </svg>
  )
}

