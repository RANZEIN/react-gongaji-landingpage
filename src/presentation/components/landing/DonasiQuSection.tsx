import type { DonasiQuCampaign } from "@/domain/entities/ecosystem"
import { DownloadDropdown } from "@/presentation/components/ui/DownloadDropdown"
import { RevealWords } from "@/presentation/components/ui/RevealWords"

export interface DonasiQuSectionProps {
  asset: (rel: string) => string
  campaigns: readonly DonasiQuCampaign[]
}

interface DonasiQuChannel {
  id: string
  category: string
  title: string
  description: string
  icon: string
}

const DONASIQU_CHANNELS: readonly DonasiQuChannel[] = [
  {
    id: "sedekah-rutin",
    category: "SEDEKAH RUTIN",
    title: "Sedekah Subuh & Jumat",
    description: "Salurkan infak harian langsung dari aplikasi dengan pencatatan riwayat yang rapi.",
    icon: "icons/donasi.webp",
  },
  {
    id: "wakaf-zakat",
    category: "WAKAF & ZAKAT",
    title: "Wakaf Produktif & Zakat",
    description: "Hitung kewajiban zakat dan salurkan wakaf kebaikan ke program yang terverifikasi.",
    icon: "icons/kalkulator-zakat.webp",
  },
  {
    id: "transparansi",
    category: "TRANSPARANSI",
    title: "Laporan Penyaluran Terbuka",
    description: "Pantau status penghimpunan dan penyaluran dana bersama Yayasan Quran Bina Bangsa.",
    icon: "icons/qurban.webp",
  },
]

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
            Kanal donasi, sedekah, dan wakaf bersama Yayasan Quran Bina Bangsa (Qubba Foundation) dengan rincian dana terbuka.
          </p>
        </div>

        <div className="gj-dqs-grid">
          <div className="gj-dqs-hero" data-rv>
            <span className="gj-dqs-pill">Segera Hadir</span>
            <h3>Salurkan kebaikan lebih aman &amp; transparan</h3>
            <p>
              Mulai dari sedekah Subuh, sedekah Jumat, hingga wakaf—semua laporan penyaluran bisa kamu pantau langsung dari aplikasi.
            </p>
            <div className="gj-dqs-actions">
              <DownloadDropdown variant="pill" label="Ikuti Kabarnya di Go Ngaji" align="start" placement="top" />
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

          {campaigns.length > 0 ? (
            <div className="gj-dqs-list" data-rv>
              {campaigns.map((camp) => (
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
              ))}
            </div>
          ) : (
            <div className="gj-dqs-list" data-rv>
              {DONASIQU_CHANNELS.map((channel) => (
                <article key={channel.id} className="gj-dqs-item">
                  <div className="gj-dqs-thumb is-icon">
                    <img src={asset(channel.icon)} alt={channel.title} width={76} height={76} loading="lazy" decoding="async" />
                  </div>
                  <div className="gj-dqs-body">
                    <div className="gj-dqs-meta">
                      <span>{channel.category}</span>
                      <small>Segera Hadir</small>
                    </div>
                    <h4>{channel.title}</h4>
                    <p className="gj-dqs-desc">{channel.description}</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

