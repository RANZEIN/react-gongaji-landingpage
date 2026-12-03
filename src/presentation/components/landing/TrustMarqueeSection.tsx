import { PARTNER_LOGOS } from "@/infrastructure/content/landingContent"
import { ICON, Svg } from "@/presentation/components/ui/Icon"
import { RevealWords } from "@/presentation/components/ui/RevealWords"

export interface TrustMarqueeSectionProps {
  asset: (rel: string) => string
}

const MARQUEE_CYCLES = [0, 1, 2] as const

export function TrustMarqueeSection({ asset }: TrustMarqueeSectionProps) {
  return (
    <section className="gj-sec gj-trust" aria-label="Partner Kami">
      <div className="gj-wrap" data-rv>
        <div className="gj-trust-head">
          <div>
            <p className="gj-eyebrow">
              <RevealWords parts={["PARTNER KAMI · KOLABORASI KEBAIKAN"]} />
            </p>
            <h2 className="gj-h3">
              <RevealWords parts={["Bersinergi bersama", ["mitra terpercaya.", "gj-grey"]]} at={2} />
            </h2>
            <p className="gj-small gj-late gj-trust-desc">
              Gongaji bermitra dengan lembaga pendidikan Al-Qur’an dan filantropi Islam untuk memperluas akses belajar mengaji serta penyaluran kebaikan yang amanah.
            </p>
          </div>
          <div className="gj-mini-arrows" aria-hidden="true">
            <Svg d={ICON.left} size={11} stroke={2} />
            <Svg d={ICON.right} size={11} stroke={2} />
          </div>
        </div>
      </div>
      <div className="gj-logos" aria-label="Daftar partner Gongaji">
        <div className="gj-logos-track">
          {[0, 1].map((half) => (
            <div key={half} className="gj-logos-half" aria-hidden={half === 1}>
              {MARQUEE_CYCLES.map((cycle) =>
                PARTNER_LOGOS.map((partner) => (
                  <span key={`${half}-${cycle}-${partner.id}`} className="gj-partner-card" title={partner.name}>
                    <img
                      src={asset(partner.path)}
                      alt={half === 0 && cycle === 0 ? partner.name : ""}
                      width={partner.width}
                      height={partner.height}
                      loading="lazy"
                      draggable={false}
                    />
                  </span>
                )),
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

