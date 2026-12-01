import type { DonasiQuCampaign } from "@/domain/entities/ecosystem"
import { DownloadDropdown } from "@/presentation/components/ui/DownloadDropdown"
import { StackedEmptyState } from "@/presentation/components/ui/EmptyState"
import { RevealWords } from "@/presentation/components/ui/RevealWords"

export interface DonasiQuSectionProps {
  asset: (rel: string) => string
  campaigns: readonly DonasiQuCampaign[]
}

export function DonasiQuSection({ asset, campaigns }: DonasiQuSectionProps) {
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
            <span className="gj-dqs-pill">Coming Soon · Qubba Foundation</span>
            <h3>Platform DonasiQu Segera Hadir</h3>
            <p>
              Bersama Yayasan Quran Bina Bangsa (Qubba Foundation), DonasiQu sedang dipersiapkan sebagai kanal sedekah, zakat, dan wakaf dengan laporan penyaluran terbuka.
            </p>
            <div className="gj-dqs-chips">
              <span>Segera Hadir</span>
              <span>Sedekah &amp; Wakaf</span>
              <span>Laporan Terbuka</span>
            </div>
            <DownloadDropdown variant="pill" label="Pantau di Gongaji App" align="start" placement="top" />
            <img
              src={asset("media/donasiqu-program.webp")}
              alt="Ilustrasi sedekah dan wakaf DonasiQu by Gongaji"
              className="gj-dqs-donor"
              width={470}
              height={560}
              loading="lazy"
              draggable={false}
            />
          </div>

          <div className="gj-dqs-list" data-rv>
            {campaigns.length > 0 ? (
              campaigns.map((camp) => (
                <article key={camp.id} className="gj-dqs-item">
                  <div className={"gj-dqs-thumb" + (camp.isIcon ? " is-icon" : "")}>
                    <img src={asset(camp.image)} alt={camp.title} width={76} height={76} />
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
                badge="Coming Soon"
                title="Belum Ada Program Donasi Aktif"
                description="Program penggalangan dana untuk wakaf mushaf santri, insentif guru ngaji, dan bantuan kemanusiaan akan segera tersedia saat DonasiQu resmi diluncurkan."
                topics={["Wakaf Mushaf", "Insentif Guru Ngaji", "Kemanusiaan"]}
                stackTag="Segera Hadir"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

