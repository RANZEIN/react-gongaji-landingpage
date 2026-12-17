import { GONGAJI_LINKS } from "@/infrastructure/config/gongajiConfig"
import { QursusLogoIcon } from "@/presentation/components/ui/BrandLogo"
import { ICON, Svg } from "@/presentation/components/ui/Icon"
import { IPhoneFrame } from "@/presentation/components/ui/PhoneMockup"

export interface DownloadSplitSectionProps {
  asset: (rel: string) => string
}

export function DownloadSplitSection({ asset }: DownloadSplitSectionProps) {
  return (
    <section id="download" className="gj-sec gj-duo" aria-label="Mulai Bersama Gongaji">
      <div className="gj-wrap gj-duo-grid">
        <article className="gj-meet" data-rv>
          <div className="gj-duo-phones" aria-hidden="true">
            <span className="gj-duo-pill">Rating 4.8★</span>
            <IPhoneFrame className="gj-phone-back">
              <img src={asset("app/app-quran.webp")} alt="" width={210} height={380} loading="lazy" decoding="async" draggable={false} />
            </IPhoneFrame>
            <IPhoneFrame className="gj-phone-front">
              <img src={asset("app/screen-gongaji.webp")} alt="" width={230} height={420} loading="lazy" decoding="async" draggable={false} />
            </IPhoneFrame>
          </div>
          <div className="gj-duo-copy">
            <Svg d={ICON.download} size={14} />
            <h3 className="gj-h3">
              Unduh
              <br />
              <span>Go Ngaji</span>
            </h3>
            <p className="gj-small">Gratis di Google Play &amp; App Store. Mulai jaga kebiasaan tilawahmu hari ini.</p>
            <div className="gj-store-row">
              <a
                className="gj-store-badge"
                href={GONGAJI_LINKS.playStore}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Unduh Gongaji App di Google Play"
              >
                <img src={asset("badges/google-play.svg")} alt="" height={40} loading="lazy" decoding="async" />
              </a>
              <a
                className="gj-store-badge"
                href={GONGAJI_LINKS.appStore}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Unduh Gongaji App di App Store"
              >
                <img src={asset("badges/app-store.svg")} alt="" height={40} loading="lazy" decoding="async" />
              </a>
            </div>
          </div>
        </article>

        <article className="gj-arch" data-rv>
          <div className="gj-duo-phones gj-qursus-phones" aria-hidden="true">
            <span className="gj-duo-pill is-qursus">Kelas Live 3 Bulan</span>
            <IPhoneFrame className="gj-phone-front">
              <img src={asset("app/screen-qursus.webp")} alt="" width={230} height={420} loading="lazy" decoding="async" draggable={false} />
            </IPhoneFrame>
          </div>
          <div className="gj-duo-copy">
            <QursusLogoIcon size={16} />
            <h3 className="gj-h3">
              Mulai Belajar
              <br />
              di Qursus
            </h3>
            <p className="gj-small">Ikuti tes penempatan level, pilih jadwal yang pas, dan pantau progres bacaanmu.</p>
            <a className="gj-btn" href={GONGAJI_LINKS.qursus} target="_blank" rel="noopener noreferrer">
              Daftar Qursus
            </a>
          </div>
        </article>
      </div>
    </section>
  )
}

