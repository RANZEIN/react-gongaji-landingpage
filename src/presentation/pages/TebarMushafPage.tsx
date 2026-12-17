import "@/presentation/styles/subpages.css"

import { useEffect, useState } from "react"
import { isPlainLeftClick } from "@/application/hooks/useRouter"
import { buildAssetResolver, GONGAJI_LINKS, TEBAR_MUSHAF_CONFIG } from "@/infrastructure/config/gongajiConfig"
import { Footer } from "@/presentation/components/layout/Footer"
import { Navbar } from "@/presentation/components/layout/Navbar"
import { ICON, Svg } from "@/presentation/components/ui/Icon"

const PROGRAM_HIGHLIGHTS = [
  "Mushaf dikirim langsung ke santri & masjid pelosok yang terverifikasi",
  "Prioritas pesantren tahfidz & rumah Qur’an yang kekurangan mushaf",
  "Laporan penyaluran transparan dengan dokumentasi nyata",
  "Bekerja sama dengan mitra terpercaya Wakaf Salman ITB",
] as const

const PROGRAM_STATS = [
  { num: "7.000+", label: "Mushaf tersalurkan" },
  { num: "82+", label: "Pesantren & Masjid" },
  { num: "4.000+", label: "Donatur berbahagia" },
] as const

export interface TebarMushafPageProps {
  dark: boolean
  onToggleDark: () => void
  onNavigate?: (to: string) => void
  assetBase?: string
}

export function TebarMushafPage({
  dark,
  onToggleDark,
  onNavigate,
  assetBase = "/assets/",
}: TebarMushafPageProps) {
  const asset = buildAssetResolver(assetBase)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    document.title = "Tebar Mushaf — Gongaji × Wakaf Salman ITB"
    return () => {
      document.title = "Gongaji — Jalani hari bersama Al-Qur’an"
    }
  }, [])

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    if (onNavigate && target.startsWith("/") && isPlainLeftClick(e)) {
      e.preventDefault()
      onNavigate(target)
    }
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(TEBAR_MUSHAF_CONFIG.campaignUrl)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const encodedUrl = encodeURIComponent(TEBAR_MUSHAF_CONFIG.campaignUrl)

  return (
    <div className={"gj-root gj-subpage" + (dark ? " gj-dark" : "")}>
      <Navbar variant="subpage" dark={dark} onToggleDark={onToggleDark} onNavigate={onNavigate} />

      <main className="gj-submain">
        <div className="gj-wrap">
          <div className="gj-reader-topbar">
            <a className="gj-back-link" href="/" onClick={(e) => handleNav(e, "/")}>
              <Svg d={ICON.left} size={13} stroke={2} /> Kembali ke Beranda
            </a>
          </div>

          <header className="gj-tm-head">
            <p className="gj-eyebrow">TEBAR MUSHAF · KOLABORASI KEBAIKAN</p>
            <h1 className="gj-h2">
              Satu mushaf, <span className="gj-accent-purple">sejuta pahala</span>
              <br />
              yang tak pernah berhenti
            </h1>
          </header>

          <section className="gj-tm-grid" aria-label="Program Tebar Mushaf">
            <div className="gj-tm-left">
              <div className="gj-tm-hero">
                <img
                  src={asset("media/donasiqu-program.webp")}
                  alt="Program Tebar Mushaf Al-Qur’an untuk Santri Pelosok"
                  width={470}
                  height={560}
                  decoding="async"
                />
                <div className="gj-tm-hero-copy">
                  <div className="gj-tm-badges">
                    <span className="gj-sub-badge">Infak Qur’an</span>
                    <span className="gj-sub-badge is-mint">✓ Wakaf Salman ITB</span>
                  </div>
                  <h2>Quran untuk Santri Pelosok Jawa Barat</h2>
                  <p>
                    Menghadirkan mushaf Al-Qur’an layak bagi santri tahfidz dan masjid di wilayah pelosok bersama mitra terpercaya.
                  </p>
                </div>
              </div>

              <div className="gj-tm-story">
                <h3>Tentang program ini</h3>
                <p className="gj-small">
                  Masih ada santri yang belajar Al-Qur’an secara bergantian karena keterbatasan mushaf, serta masjid di pelosok yang hanya memiliki sedikit mushaf layak baca. Donasimu membantu menghadirkan mushaf baru yang menyentuh ratusan hati.
                </p>

                <blockquote className="gj-tm-quote">
                  <p>
                    “Jika seseorang meninggal dunia, maka terputuslah amalannya kecuali tiga perkara: sedekah jariyah, ilmu yang bermanfaat, atau doa anak yang sholeh.”
                  </p>
                  <strong>— HR. Muslim</strong>
                </blockquote>

                <ul className="gj-tm-list">
                  {PROGRAM_HIGHLIGHTS.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="gj-tm-stats">
                {PROGRAM_STATS.map((st) => (
                  <div key={st.label} className="gj-tm-stat">
                    <b>{st.num}</b>
                    <span>{st.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <aside className="gj-tm-aside">
              <div className="gj-form-card gj-tm-card">
                <div className="gj-tm-org">
                  <img
                    src={asset("partner/wakaf-salman.png")}
                    alt="Wakaf Salman ITB"
                    width={42}
                    height={42}
                    decoding="async"
                  />
                  <div>
                    <strong>Quran untuk Santri Pelosok Jabar</strong>
                    <small>Wakaf Salman ITB · Akun terverifikasi ✓</small>
                  </div>
                </div>

                <div className="gj-tm-progress">
                  <div className="gj-tm-nums">
                    <div>
                      <small>Terkumpul</small>
                      <b>{TEBAR_MUSHAF_CONFIG.collectedAmountText}</b>
                    </div>
                    <div className="is-right">
                      <small>Dana dibutuhkan</small>
                      <span>{TEBAR_MUSHAF_CONFIG.targetAmountText}</span>
                    </div>
                  </div>
                  <div className="gj-cs-track">
                    <i style={{ width: `${Math.max(2, TEBAR_MUSHAF_CONFIG.progressPct)}%` }} />
                  </div>
                  <div className="gj-tm-meta">
                    <span>Open Goal</span>
                    <span>Program Berkelanjutan</span>
                  </div>
                </div>

                <div className="gj-tm-actions">
                  <a
                    href={TEBAR_MUSHAF_CONFIG.campaignUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gj-btn gj-btn-full"
                  >
                    <Svg d={ICON.heart} size={14} stroke={2} /> Donasi Mushaf Sekarang
                  </a>
                  <a
                    href={TEBAR_MUSHAF_CONFIG.whatsappDonateHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gj-tm-wa-btn"
                  >
                    Donasi Via WhatsApp
                  </a>
                </div>

                <div className="gj-tm-share">
                  <span>Bagikan program:</span>
                  <div className="gj-tm-share-btns">
                    <a
                      href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Bagikan ke Facebook"
                    >
                      FB
                    </a>
                    <a
                      href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=Bantu+wakafkan+Quran+untuk+santri+pelosok!`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Bagikan ke X"
                    >
                      X
                    </a>
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(`Bantu wakafkan Quran untuk santri pelosok Jabar! ${TEBAR_MUSHAF_CONFIG.campaignUrl}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Bagikan ke WhatsApp"
                    >
                      WA
                    </a>
                    <button type="button" onClick={handleCopy}>
                      {copied ? "✓ Disalin" : "Salin Link"}
                    </button>
                  </div>
                </div>

                <div className="gj-tm-jariyah">
                  ✨ <b>Sedekah Jariyah</b> — setiap kali mushaf dibuka &amp; ayat dilantunkan, pahala terus mengalir tanpa batas waktu.
                </div>
              </div>
            </aside>
          </section>
        </div>
      </main>

      <Footer variant="subpage" email={GONGAJI_LINKS.email} onNavigate={onNavigate} />
    </div>
  )
}

