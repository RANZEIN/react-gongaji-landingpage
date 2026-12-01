import { TRUST_ITEMS } from "@/infrastructure/content/landingContent"
import { ICON, Svg } from "@/presentation/components/ui/Icon"
import { RevealWords } from "@/presentation/components/ui/RevealWords"

const TRUST_ICONS = [
  ICON.download,
  ICON.user,
  ICON.spark,
  ICON.heart,
  ICON.grid,
  ICON.book,
  ICON.globe,
] as const

export function TrustMarqueeSection() {
  return (
    <section className="gj-sec gj-trust" aria-label="Pencapaian Gongaji">
      <div className="gj-wrap" data-rv>
        <div className="gj-trust-head">
          <div>
            <h2 className="gj-h3">
              <RevealWords parts={["Perjalanan baik", ["yang terus bertumbuh.", "gj-grey"]]} />
            </h2>
            <p className="gj-small gj-late">
              50 ribu+ download · 10 ribu+ pengguna aktif bulanan · Ribuan aktivitas tilawah setiap hari (Data internal Gongaji App, September 2026).
            </p>
          </div>
          <div className="gj-mini-arrows" aria-hidden="true">
            <Svg d={ICON.left} size={11} stroke={2} />
            <Svg d={ICON.right} size={11} stroke={2} />
          </div>
        </div>
      </div>
      <div className="gj-logos" aria-label="Sorotan angka ekosistem Gongaji">
        <div className="gj-logos-track">
          {[0, 1].map((rep) =>
            TRUST_ITEMS.map((item, i) => (
              <span key={rep + item} className="gj-logo-item" aria-hidden={rep === 1}>
                <Svg d={TRUST_ICONS[i]} size={18} />
                {item}
              </span>
            )),
          )}
        </div>
      </div>
    </section>
  )
}

