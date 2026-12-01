import { GONGAJI_LINKS } from "@/infrastructure/config/gongajiConfig"
import { DownloadDropdown } from "@/presentation/components/ui/DownloadDropdown"
import { StackedEmptyState } from "@/presentation/components/ui/EmptyState"
import { ICON, Svg } from "@/presentation/components/ui/Icon"
import { RevealWords } from "@/presentation/components/ui/RevealWords"

export interface EcosystemBentoSectionProps {
  asset: (rel: string) => string
}

export function EcosystemBentoSection({ asset }: EcosystemBentoSectionProps) {
  return (
    <section id="fitur" className="gj-sec gj-story" aria-label="Ekosistem Gongaji: Go Ngaji, Qursus, dan DonasiQu">
      <div className="gj-wrap">
        <div data-rv className="gj-center-head">
          <p className="gj-eyebrow">
            <RevealWords parts={["EKOSISTEM", ["GONGAJI", "gj-bluew"]]} />
          </p>
          <h2 className="gj-h2 gj-center">
            <RevealWords parts={["Go Ngaji, Qursus,", "\n", "dan DonasiQu"]} at={3} />
          </h2>
        </div>

        <div className="gj-bento">
          <div className="gj-col">
            <article className="gj-bcard gj-b1" data-rv>
              <span className="gj-label">
                <Svg d={ICON.download} size={10} stroke={2} /> Go Ngaji App · 4,8★ &amp; 4,9★
              </span>
              <div className="gj-pile" aria-hidden="true">
                <div className="gj-pcard gj-pc1">
                  <div className="gj-pc-top">
                    <span className="gj-pc-pill">AL-QUR’AN</span>
                    <img src={asset("05-bento-pilar/tafsir.webp")} alt="" width={24} height={24} className="gj-pc-ico" />
                  </div>
                  <div className="gj-pc-mid">
                    <strong>30 Hari</strong>
                    <span>Target Khatam · Hari ke-12</span>
                  </div>
                  <div>
                    <div className="gj-pc-bar">
                      <i style={{ width: "72%" }} />
                    </div>
                    <span className="gj-pc-meta">Al-Baqarah : 142</span>
                  </div>
                </div>
                <div className="gj-pcard gj-pc2">
                  <div className="gj-pc-top">
                    <span className="gj-pc-pill gj-pc-pill-w">IBADAH</span>
                    <img src={asset("05-bento-pilar/jadwal-sholat.webp")} alt="" width={24} height={24} className="gj-pc-ico" />
                  </div>
                  <div className="gj-pc-mid">
                    <strong>04:03</strong>
                    <span>Adzan &amp; Arah Kiblat</span>
                  </div>
                  <div className="gj-pc-chips">
                    <span>Dzikir</span>
                    <span>Manasik VR</span>
                  </div>
                </div>
                <div className="gj-pcard gj-pc3">
                  <div className="gj-pc-top">
                    <span className="gj-pc-pill gj-pc-pill-y">MUROTTAL</span>
                    <img src={asset("05-bento-pilar/dzikir.webp")} alt="" width={24} height={24} className="gj-pc-ico" />
                  </div>
                  <div className="gj-pc-mid">
                    <strong>11 Qari</strong>
                    <span>Tikrar &amp; Qu-Lib 300+ Buku</span>
                  </div>
                  <div className="gj-pc-bars">
                    <i style={{ height: "42%" }} />
                    <i style={{ height: "85%" }} />
                    <i style={{ height: "62%" }} />
                    <i style={{ height: "100%" }} />
                    <i style={{ height: "70%" }} />
                    <i style={{ height: "48%" }} />
                  </div>
                </div>
                <span className="gj-tag gj-blue gj-t9">25+ fitur</span>
              </div>
              <h3 className="gj-h4">01 — Go Ngaji · Teman Tilawah &amp; Ibadah Harian</h3>
              <p className="gj-small">
                Aplikasi Al-Qur’an digital dengan penanda ayat otomatis, target khatam 30 hari, murottal 11 qari, Qu-Lib 300+ buku, serta 25+ fitur ibadah harian gratis.
              </p>
              <DownloadDropdown variant="chip" label="Unduh Go Ngaji App" align="start" />
            </article>

            <article className="gj-bcard gj-img" data-rv>
              <div className="gj-photo">
                <img
                  src={asset("05-bento-pilar/card2-qursus.webp")}
                  alt="Kelas live Qursus by Gongaji bersama pengajar mengaji daring"
                  width={1280}
                  height={800}
                  style={{ objectPosition: "50% 25%" }}
                />
                <div className="gj-ph-badge" aria-hidden="true">
                  <strong>Qursus · Kelas Live 3 Bulan</strong>
                  <span>Grup kecil 5–8 peserta · Ikhwan &amp; Akhwat terpisah</span>
                </div>
              </div>
              <h3 className="gj-h4">02 — Qursus · Belajar Ngaji Dibimbing Pengajar</h3>
              <p className="gj-small">
                Sub-brand edukasi Gongaji dengan kelas live berjenjang dari Pemula 1 hingga Mahir 2. Lengkap dengan evaluasi berkala, rapor perkembangan, dan sertifikat.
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
                  badge="Coming Soon"
                  title="Program DonasiQu dalam Persiapan"
                  topics={["Wakaf Mushaf", "Guru Ngaji", "Kemanusiaan"]}
                  stackTag="Segera Hadir"
                />
              </div>
              <h3 className="gj-h4">03 — DonasiQu · Berbagi Kebaikan (Segera Hadir)</h3>
              <p className="gj-small">
                Sub-brand filantropi Gongaji bersama Yayasan Quran Bina Bangsa (Qubba Foundation) untuk sedekah, zakat, dan wakaf transparan sedang dalam tahap persiapan.
              </p>
              <a className="gj-chipbtn" href="#donasiqu">
                Coming Soon →
              </a>
            </article>

            <article className="gj-bcard gj-phone-wrap" data-rv>
              <span className="gj-pen" aria-hidden="true">
                <Svg d={ICON.book} size={13} />
              </span>
              <div className="gj-phone">
                <div className="gj-ph-status">
                  <span>Ekosistem Gongaji</span>
                  <span>50rb+ Unduhan</span>
                </div>
                <div className="gj-ph-hero">
                  <small>Satu Ekosistem</small>
                  <b>#JadiLebihMudah</b>
                  <div className="gj-ph-pills">
                    <span>Go Ngaji</span>
                    <span>Qursus</span>
                    <span>DonasiQu</span>
                  </div>
                </div>
                <div className="gj-ph-qulib">
                  <img src={asset("05-bento-pilar/tafsir.webp")} alt="" width={34} height={34} aria-hidden="true" />
                  <div>
                    <strong>Baca · Belajar · Berbagi</strong>
                    <span>Tilawah harian, kelas ngaji &amp; donasi</span>
                  </div>
                </div>
                <div className="gj-ph-foot">
                  <em>Bersama Qubba Foundation</em>
                  <small>Gongaji App · Qursus · DonasiQu</small>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}

