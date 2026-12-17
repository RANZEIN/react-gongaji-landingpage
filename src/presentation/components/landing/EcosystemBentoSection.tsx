import { GONGAJI_LINKS } from "@/infrastructure/config/gongajiConfig"
import { DownloadDropdown } from "@/presentation/components/ui/DownloadDropdown"
import { StackedEmptyState } from "@/presentation/components/ui/EmptyState"
import { QursusLogoIcon } from "@/presentation/components/ui/BrandLogo"
import { ICON, Svg } from "@/presentation/components/ui/Icon"
import { PhoneMockup, IPhoneFrame } from "@/presentation/components/ui/PhoneMockup"
import { RevealWords } from "@/presentation/components/ui/RevealWords"

export interface EcosystemBentoSectionProps {
  asset: (rel: string) => string
}

export function EcosystemBentoSection({ asset }: EcosystemBentoSectionProps) {
  return (
      <section id="fitur" className="gj-sec gj-story" aria-label="Ekosistem Gongaji: Go Ngaji App dan Qursus">
        <div className="gj-wrap">
          <div data-rv className="gj-center-head">
            <p className="gj-eyebrow">
              <RevealWords parts={["EKOSISTEM", ["GONGAJI", "gj-bluew"]]} />
            </p>
            <h2 className="gj-h2 gj-center">
              <RevealWords parts={["Satu ekosistem", "\n", "ibadah harianmu"]} at={3} />
            </h2>
          </div>

          <div className="gj-bento">
            <div className="gj-col">
              <article className="gj-bcard gj-img" data-rv>
                <PhoneMockup
                  tone="gongaji"
                  src={asset("app/screen-gongaji.webp")}
                  alt="Tampilan Go Ngaji App dengan jadwal shalat dan Quran Booster"
                  badge="Go Ngaji"
                  meta="4.8★"
                />
                <span className="gj-label">
                  <Svg d={ICON.download} size={10} stroke={2} /> Go Ngaji · Tilawah &amp; Ibadah
                </span>
                <h3 className="gj-h4">Go Ngaji — Kebiasaan Ibadah</h3>
                <p className="gj-small">
                  Mushaf digital (tilawah, per ayat, perkata), pelacak target tilawah &amp; hafalan, jadwal shalat sesuai lokasi, serta 300+ buku di Qu-Lib.
                </p>
                <DownloadDropdown variant="chip" label="Unduh Go Ngaji" align="start" />
              </article>

              <article className="gj-bcard gj-img" data-rv>
                <PhoneMockup
                  tone="qursus"
                  src={asset("app/screen-qursus.webp")}
                  alt="Tampilan Qursus by Gongaji kelas belajar tahsin dan Al-Qur’an terbimbing pengajar"
                  badge="Kelas Live 3 Bulan"
                  meta="5–8 Peserta"
                />
                <span className="gj-label">
                  <QursusLogoIcon size={11} /> Qursus by Gongaji · Ikhwan &amp; Akhwat Terpisah
                </span>
                <h3 className="gj-h4">Qursus — Belajar Terbimbing</h3>
                <p className="gj-small">
                  Daftar dan ikuti tes penempatan level, lalu belajar live bersama pengajar bersertifikat lengkap dengan evaluasi dan rapor.
                </p>
                <a className="gj-chipbtn" href={GONGAJI_LINKS.qursusSignup} target="_blank" rel="noopener noreferrer">
                  Daftar Qursus
                </a>
              </article>
            </div>

            <div className="gj-col gj-col-r">
              <article className="gj-bcard gj-img" data-rv>
                <div className="gj-photo gj-dq-bento">
                  <StackedEmptyState
                    compact
                    icon="heart"
                    badge="Segera Hadir"
                    title="Penyaluran Donasi & Wakaf"
                    topics={["Wakaf Mushaf", "Guru Ngaji", "Kemanusiaan"]}
                    stackTag="DonasiQu"
                  />
                </div>
                <h3 className="gj-h4">DonasiQu — Salurkan Kebaikan</h3>
                <p className="gj-small">
                  Siap menyalurkan sedekah Subuh, Jumat, zakat, dan wakaf bersama Qubba Foundation dengan laporan terbuka.
                </p>
                <a className="gj-chipbtn" href="#unduh">
                  Ikuti Kabarnya di App →
                </a>
              </article>

              <article className="gj-bcard gj-phone-wrap" data-rv>
                <span className="gj-pen" aria-hidden="true">
                  <Svg d={ICON.book} size={13} />
                </span>
                <IPhoneFrame className="gj-phone" darkScreen>
                  <div className="gj-ph-status">
                    <span>Ekosistem Gongaji</span>
                    <span>iOS &amp; Android</span>
                  </div>
                  <div className="gj-ph-hero">
                    <small>Satu Ekosistem</small>
                    <b>#JadiLebihMudah</b>
                    <div className="gj-ph-pills">
                      <span>Go Ngaji App</span>
                      <span>Qursus</span>
                      <span>Qu-Lib</span>
                    </div>
                  </div>
                  <div className="gj-ph-qulib">
                    <img src={asset("icons/tafsir.webp")} alt="" width={34} height={34} loading="lazy" decoding="async" aria-hidden="true" />
                    <div>
                      <strong>Baca · Belajar · Istiqamah</strong>
                      <span>Tilawah harian, kelas ngaji &amp; referensi</span>
                    </div>
                  </div>
                  <div className="gj-ph-foot">
                    <em>Bersama Qubba Foundation</em>
                    <small>Go Ngaji App · Qursus · Qu-Lib</small>
                  </div>
                </IPhoneFrame>
              </article>
            </div>
          </div>
        </div>
      </section>
      )
}
