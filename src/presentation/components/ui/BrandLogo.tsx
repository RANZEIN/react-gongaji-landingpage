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

export function QursusLogoIcon({ size = 16 }: { size?: number }) {
  const width = Math.round((size * 73.16) / 99.15 * 10) / 10
  return (
    <svg viewBox="0 0 73.16 99.15" width={width} height={size} fill="currentColor" aria-hidden="true">
      <path d="M73.16,99.15l-9.79-11.37-13.13-.45-5.58-.92c2.06-.49,4.03-1.11,5.9-1.88.44-.18.87-.37,1.3-.57,3.49-1.72,6.56-3.92,9.24-6.6,1.32-1.32,2.53-2.74,3.61-4.25h0c.05-.08.11-.14.16-.21,2.31-2.92,4.06-6.04,5.26-9.39,1.23-3.42,1.84-7.26,1.84-11.52,0-4.84-.89-9.4-2.66-13.66-1.78-4.26-4.28-8.03-7.51-11.29-3.23-3.26-7.02-5.8-11.38-7.61-4.36-1.8-9.16-2.71-14.39-2.71s-9.95.91-14.34,2.76c-.77.33-1.52.67-2.25,1.04-3.45,1.71-6.51,3.9-9.17,6.57-1.32,1.32-2.53,2.74-3.61,4.25-.06.07-.11.13-.15.21-1.5,2.1-2.76,4.37-3.8,6.82-1.8,4.3-2.71,8.9-2.71,13.81s.89,9.39,2.66,13.66c1.78,4.26,4.27,8,7.51,11.24,1.73,1.73,3.64,3.26,5.7,4.6h-.02c16.31,11.21,35.6,17.29,55.4,17.46l1.91.02ZM16.66,40.37c1.88-3.49,4.47-6.28,7.8-8.38.12-.08.24-.15.36-.22,3.24-1.95,6.95-2.92,11.12-2.92,4.39,0,8.26,1.08,11.62,3.24,3.36,2.16,5.96,5.02,7.79,8.57,1.84,3.55,2.76,7.4,2.76,11.53s-.94,8.05-2.81,11.57c-1.88,3.52-4.47,6.32-7.8,8.38-.39.24-.8.48-1.2.69-.03.03-.04.03-.07.04-3.02,1.58-6.43,2.37-10.21,2.37-4.32,0-8.17-1.05-11.53-3.15-3.35-2.09-5.97-4.9-7.84-8.42-1.87-3.52-2.81-7.41-2.81-11.67s.94-8.14,2.81-11.63Z" />
      <rect x="38.68" y="2.02" width="9.75" height="9.75" transform="translate(7.88 32.82) rotate(-45)" />
      <rect x="23.33" y="2.02" width="9.75" height="9.75" transform="translate(3.39 21.97) rotate(-45)" />
    </svg>
  )
}

