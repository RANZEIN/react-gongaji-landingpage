import type { MouseEvent } from "react"
import { isPlainLeftClick } from "@/application/hooks/useRouter"
import type { DonasiQuCampaign } from "@/domain/entities/ecosystem"
import { DownloadDropdown } from "@/presentation/components/ui/DownloadDropdown"
import { StackedEmptyState } from "@/presentation/components/ui/EmptyState"
import { RevealWords } from "@/presentation/components/ui/RevealWords"

export interface DonasiQuSectionProps {
  asset: (rel: string) => string
  campaigns: readonly DonasiQuCampaign[]
  onNavigate?: (to: string) => void
}

export function DonasiQuSection({ asset, campaigns, onNavigate }: DonasiQuSectionProps) {
  const handleMushafClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (onNavigate && isPlainLeftClick(e)) {
      e.preventDefault()
      onNavigate("/tebar-mushaf")
    }
  }

  return (
    <section id="donasiqu" className="gj-sec gj-donasiqu" aria-label="DonasiQu by Gongaji">
      <div className="gj-wrap">
        <div className="gj-dqs-head" data-rv>
          <div>
            <p className="gj-eyebrow">
              <RevealWords parts={["FILANTROPI & WAKAF ·", ["DONASIQU BY GONGAJI", "gj-purplew"]]} />
            </p>
            <h2 className="gj-h2">
              <RevealWords parts={["Kebaikan yang lahir", "\n", "dari rasa percaya."]} at={2} />
            </h2>
          </div>
          <p className="gj-small gj-dqs-sub">
            Platform donasi online, sedekah, dan wakaf bersama Yayasan Quran Bina Bangsa (Qubba Foundation) dengan rincian dana &amp; laporan penyaluran terbuka.
          </p>
        </div>

        <div className="gj-dqs-grid">
          <div className="gj-dqs-hero" data-rv>
            <span className="gj-dqs-pill">Segera Hadir · Qubba Foundation</span>
            <h3>Berbagi Lebih Dekat lewat DonasiQu</h3>
            <p>
              Sedang dipersiapkan sebagai kanal resmi sedekah, zakat, dan wakaf bersama Yayasan Quran Bina Bangsa dengan laporan penyaluran terbuka.
            </p>
            <div className="gj-dqs-chips">
              <span>Wakaf &amp; Zakat</span>
              <span>Sedekah Rutin</span>
              <span>Laporan Terbuka</span>
            </div>
            <div className="gj-dqs-actions">
              <DownloadDropdown variant="pill" label="Ikuti Kabarnya di App" align="start" placement="top" />
              <a href="/tebar-mushaf" className="gj-dqs-link" onClick={handleMushafClick}>
                Program Tebar Mushaf →
              </a>
            </div>
            <img
              src={asset("media/donasiqu-program.webp")}
              alt="Ilustrasi sedekah dan wakaf DonasiQu by Gongaji"
              className="gj-dqs-donor"
              width={470}
              height={560}
              loading="lazy"
              decoding="async"
              draggable={false}
            />
          </div>

          <div className="gj-dqs-list" data-rv>
            {campaigns.length > 0 ? (
              campaigns.map((camp) => (
                <article key={camp.id} className="gj-dqs-item">
                  <div className={"gj-dqs-thumb" + (camp.isIcon ? " is-icon" : "")}>
                    <img src={asset(camp.image)} alt={camp.title} width={76} height={76} loading="lazy" decoding="async" />
                  </div>
                  <div className="gj-dqs-body">
                    <div className="gj-dqs-meta">
                      <span>{camp.category}</span>
                      <small>{camp.daysLeft}</small>
                    </div>
                    <h4>{camp.title}</h4>
                    <div className="gj-dqs-bar">
                      <i style={{ width: `${camp.pct}%` }} />
                    </div>
                    <div className="gj-dqs-foot">
                      <span>
                        <b>{camp.raisedText}</b> / {camp.targetText}
                      </span>
                      <small>{camp.donors} donatur</small>
                    </div>
                  </div>
                </article>
              ))
            ) : (
              <StackedEmptyState
                icon="heart"
                badge="Segera Hadir"
                title="Program DonasiQu Sedang Disiapkan"
                description="Penyaluran wakaf mushaf santri, kafalah guru ngaji, dan bantuan kemanusiaan akan segera dibuka saat DonasiQu resmi meluncur."
                topics={["Wakaf Mushaf", "Kafalah Guru Ngaji", "Kemanusiaan"]}
                stackTag="DonasiQu"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

