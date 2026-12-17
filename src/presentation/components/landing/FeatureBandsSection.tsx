import type { CSSProperties, RefObject } from "react"
import { BAND_BOT_ASSETS, BAND_TOP_ASSETS } from "@/infrastructure/content/landingContent"
import { GongajiMarkIcon } from "@/presentation/components/ui/BrandLogo"
import { RevealWords } from "@/presentation/components/ui/RevealWords"

export interface FeatureBandsSectionProps {
  asset: (rel: string) => string
  bandsRef: RefObject<HTMLElement>
  bandARef: RefObject<HTMLDivElement>
  bandBRef: RefObject<HTMLDivElement>
}

export function FeatureBandsSection({ asset, bandsRef, bandARef, bandBRef }: FeatureBandsSectionProps) {
  return (
      <section ref={bandsRef} className="gj-bands" aria-label="Fitur Ibadah Go Ngaji App">
        <div ref={bandARef} className="gj-band gj-band-a" aria-hidden="true">
          {BAND_TOP_ASSETS.map((item, i) => (
            <span
              key={item.path + i}
              className="gj-av gj-av-icon"
              style={{ ["--y" as string]: ((i * 37) % 5) * 12 - 24 + "px", backgroundColor: item.bg } as CSSProperties}
            >
              <img src={asset(item.path)} alt="" width={88} height={88} loading="lazy" decoding="async" />
            </span>
          ))}
        </div>
        <div className="gj-bands-mid" data-rv>
          <span className="gj-spark" aria-hidden="true">
            <GongajiMarkIcon size={18} />
          </span>
          <h2 className="gj-h2 gj-center">
            <RevealWords parts={["Teman ibadah lengkap", "\n", "dalam satu aplikasi"]} />
          </h2>
          <p className="gj-small gj-center">
            <RevealWords
              parts={["Jadwal shalat, arah kiblat, dzikir harian, QR Reader mushaf & buku, hingga simulasi manasik VR."]}
              at={6}
            />
          </p>
        </div>
        <div ref={bandBRef} className="gj-band gj-band-b" aria-hidden="true">
          {BAND_BOT_ASSETS.map((item, i) => (
            <span
              key={item.path + i}
              className={"gj-av" + (item.kind === "icon" ? " gj-av-icon" : " gj-av-portrait")}
              style={{ ["--y" as string]: ((i * 53) % 5) * 12 - 24 + "px", backgroundColor: item.bg } as CSSProperties}
            >
              <img src={asset(item.path)} alt="" width={88} height={88} loading="lazy" decoding="async" />
            </span>
          ))}
        </div>
      </section>
      )
}
