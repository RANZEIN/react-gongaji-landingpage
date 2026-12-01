import { GONGAJI_LINKS } from "@/infrastructure/config/gongajiConfig"
import { ICON, Svg } from "@/presentation/components/ui/Icon"

export interface DownloadSplitSectionProps {
  asset: (rel: string) => string
}

export function DownloadSplitSection({ asset }: DownloadSplitSectionProps) {
  return (
    <section id="download" className="gj-sec gj-duo" aria-label="Mulai Bersama Gongaji">
      <div className="gj-wrap gj-duo-grid">
        <article className="gj-meet" data-rv>
          <div className="gj-duo-phones" aria-hidden="true">
            <span className="gj-duo-pill">50rb+ Unduhan · 25+ Fitur</span>
            <div className="gj-phone-back">
              <img src={asset("09-download-cta/app-quran.webp")} alt="" width={210} height={380} draggable={false} />
            </div>
            <div className="gj-phone-front">
              <img src={asset("09-download-cta/app-home.webp")} alt="" width={230} height={420} draggable={false} />
            </div>
          </div>
          <div className="gj-duo-copy">
            <Svg d={ICON.download} size={14} />
            <h3 className="gj-h3">
              Unduh
              <br />
              <span>Gongaji App</span>
            </h3>
            <p className="gj-small">Tersedia gratis di Google Play (4,8★) dan App Store (4,9★). Mulai kebiasaan tilawahmu hari ini.</p>
            <div className="gj-store-row">
              <a
                className="gj-store-badge"
                href={GONGAJI_LINKS.playStore}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download Gongaji di Google Play"
              >
                <img src={asset("09-download-cta/badge-google-play.svg")} alt="" height={40} />
              </a>
              <a
                className="gj-store-badge"
                href={GONGAJI_LINKS.appStore}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download Gongaji di App Store"
              >
                <img src={asset("09-download-cta/badge-app-store.svg")} alt="" height={40} />
              </a>
            </div>
          </div>
        </article>

        <article className="gj-arch" data-rv>
          <div className="gj-qursus-ui" aria-hidden="true">
            <div className="gj-qursus-photo">
              <img src={asset("09-download-cta/qursus-mentor.webp")} alt="" width={520} height={240} draggable={false} />
              <span className="gj-qursus-live">Kelas Live · 5–8 Peserta</span>
            </div>
            <div className="gj-qursus-steps">
              {[
                { label: "Pemula 1", st: "done" },
                { label: "Pemula 2", st: "on" },
                { label: "Pemula 3", st: "" },
                { label: "Mahir 1", st: "" },
                { label: "Mahir 2", st: "" },
              ].map((lv) => (
                <span key={lv.label} className={lv.st}>
                  {lv.label}
                </span>
              ))}
            </div>
            <div className="gj-qursus-tags">
              <span>Asesmen Awal</span>
              <span>Ikhwan &amp; Akhwat Terpisah</span>
              <span>Rapor &amp; Sertifikat</span>
            </div>
          </div>
          <div className="gj-duo-copy">
            <Svg d={ICON.spark} size={14} />
            <h3 className="gj-h3">
              Mulai Belajar
              <br />
              di Qursus
            </h3>
            <p className="gj-small">Ikuti asesmen awal, pilih jadwal kelas live kecil bersama pengajar bersertifikat, dan pantau rapor progresmu.</p>
            <a className="gj-btn" href={GONGAJI_LINKS.qursus} target="_blank" rel="noopener noreferrer">
              Daftar Qursus
            </a>
          </div>
        </article>
      </div>
    </section>
  )
}

