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
              <img src={asset("app/app-quran.webp")} alt="" width={210} height={380} draggable={false} />
            </div>
            <div className="gj-phone-front">
              <img src={asset("app/app-home.webp")} alt="" width={230} height={420} draggable={false} />
            </div>
          </div>
          <div className="gj-duo-copy">
            <Svg d={ICON.download} size={14} />
            <h3 className="gj-h3">
              Unduh
              <br />
              <span>Gongaji App</span>
            </h3>
            <p className="gj-small">Tersedia gratis di Google Play dan App Store (4.8★). Mulai kebiasaan tilawahmu hari ini.</p>
            <div className="gj-store-row">
              <a
                className="gj-store-badge"
                href={GONGAJI_LINKS.playStore}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download Gongaji di Google Play"
              >
                <img src={asset("badges/google-play.svg")} alt="" height={40} />
              </a>
              <a
                className="gj-store-badge"
                href={GONGAJI_LINKS.appStore}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download Gongaji di App Store"
              >
                <img src={asset("badges/app-store.svg")} alt="" height={40} />
              </a>
            </div>
          </div>
        </article>

        <article className="gj-arch" data-rv>
          <div className="gj-duo-phones gj-qursus-phones" aria-hidden="true">
            <span className="gj-duo-pill is-qursus">Kelas Live · 5–8 Peserta</span>
            <div className="gj-phone-back gj-qursus-backphone">
              <div className="gj-qscreen-head">
                <small>JENJANG QURSUS</small>
                <b>Pemula 1 – Mahir 2</b>
              </div>
              <div className="gj-qscreen-steps">
                <span className="done">Pemula 1 · Selesai</span>
                <span className="on">Pemula 2 · Aktif</span>
                <span>Pemula 3</span>
                <span>Mahir 1</span>
                <span>Mahir 2</span>
              </div>
              <div className="gj-qscreen-tags">
                <span>Asesmen Awal</span>
                <span>Sertifikat Resmi</span>
              </div>
            </div>
            <div className="gj-phone-front">
              <img src={asset("app/screen-qursus.webp")} alt="" width={230} height={420} draggable={false} />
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

