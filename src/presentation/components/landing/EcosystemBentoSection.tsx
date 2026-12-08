import { GONGAJI_LINKS } from "@/infrastructure/config/gongajiConfig"
import { DownloadDropdown } from "@/presentation/components/ui/DownloadDropdown"
import { StackedEmptyState } from "@/presentation/components/ui/EmptyState"
import { ICON, Svg } from "@/presentation/components/ui/Icon"
import { PhoneMockup, IPhoneFrame } from "@/presentation/components/ui/PhoneMockup"
import { RevealWords } from "@/presentation/components/ui/RevealWords"

export interface EcosystemBentoSectionProps {
  asset: (rel: string) => string
}

export function EcosystemBentoSection({ asset }: EcosystemBentoSectionProps) {
  return (
      <section id="fitur" className="gj-sec gj-story" aria-label="Ekosistem Gongaji: Gongaji App, Qursus, dan DonasiQu">
        <div className="gj-wrap">
          <div data-rv className="gj-center-head">
            <p className="gj-eyebrow">
              <RevealWords parts={["EKOSISTEM", ["GONGAJI", "gj-bluew"]]} />
            </p>
            <h2 className="gj-h2 gj-center">
              <RevealWords parts={["Gongaji App, Qursus,", "\n", "dan DonasiQu"]} at={3} />
            </h2>
          </div>

          <div className="gj-bento">
            <div className="gj-col">
              <article className="gj-bcard gj-img" data-rv>
                <PhoneMockup
                  tone="gongaji"
                  src={asset("app/screen-gongaji.webp")}
                  alt="Tampilan Gongaji App dengan jadwal shalat, Quran Booster, dan 25+ fitur ibadah"
                  badge="25+ Fitur"
                  meta="4.8★"
                />
                <span className="gj-label">
                  <Svg d={ICON.download} size={10} stroke={2} /> Gongaji App · Tilawah &amp; Ibadah
                </span>
                <h3 className="gj-h4">01 — Gongaji App · Teman Tilawah &amp; Ibadah</h3>
                <p className="gj-small">
                  Al-Qur’an digital dengan penanda ayat otomatis, target khatam 30 hari, murottal 11 qari, Qu-Lib 300+ buku, serta 25+ fitur ibadah gratis.
                </p>
                <DownloadDropdown variant="chip" label="Unduh Gongaji App" align="start" />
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
                  <Svg d={ICON.spark} size={10} stroke={2} /> Qursus by Gongaji · Ikhwan &amp; Akhwat Terpisah
                </span>
                <h3 className="gj-h4">02 — Qursus · Belajar Ngaji Dibimbing Pengajar</h3>
                <p className="gj-small">
                  Kelas mengaji live berjenjang (Pemula 1 – Mahir 2) bersama pengajar bersertifikat, lengkap dengan evaluasi berkala, rapor progres, dan sertifikat resmi.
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
                <h3 className="gj-h4">03 — DonasiQu · Salurkan Kebaikan</h3>
                <p className="gj-small">
                  Kanal kebaikan dan filantropi bersama Yayasan Quran Bina Bangsa (Qubba Foundation) untuk menyalurkan sedekah, zakat, dan wakaf secara transparan.
                </p>
                <a className="gj-chipbtn" href="#donasiqu">
                  Info DonasiQu →
                </a>
              </article>

              <article className="gj-bcard gj-phone-wrap" data-rv>
                <span className="gj-pen" aria-hidden="true">
                  <Svg d={ICON.book} size={13} />
                </span>
                <IPhoneFrame className="gj-phone" darkScreen>
                  <div className="gj-ph-status">
                    <span>Ekosistem Gongaji</span>
                    <span>50rb+ Unduhan</span>
                  </div>
                  <div className="gj-ph-hero">
                    <small>Satu Ekosistem</small>
                    <b>#JadiLebihMudah</b>
                    <div className="gj-ph-pills">
                      <span>Gongaji App</span>
                      <span>Qursus</span>
                      <span>DonasiQu</span>
                    </div>
                  </div>
                  <div className="gj-ph-qulib">
                    <img src={asset("icons/tafsir.webp")} alt="" width={34} height={34} loading="lazy" decoding="async" aria-hidden="true" />
                    <div>
                      <strong>Baca · Belajar · Berbagi</strong>
                      <span>Tilawah harian, kelas ngaji &amp; donasi</span>
                    </div>
                  </div>
                  <div className="gj-ph-foot">
                    <em>Bersama Qubba Foundation</em>
                    <small>Gongaji App · Qursus · DonasiQu</small>
                  </div>
                </IPhoneFrame>
              </article>
            </div>
          </div>
        </div>
      </section>
      )
}
