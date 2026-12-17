import "@/presentation/styles/subpages.css"

import { useEffect, useState, type FormEvent } from "react"
import { isPlainLeftClick } from "@/application/hooks/useRouter"
import { GONGAJI_LINKS } from "@/infrastructure/config/gongajiConfig"
import { Footer } from "@/presentation/components/layout/Footer"
import { Navbar } from "@/presentation/components/layout/Navbar"
import { ICON, Svg } from "@/presentation/components/ui/Icon"

export interface ComingSoonPageProps {
  dark: boolean
  onToggleDark: () => void
  onNavigate?: (to: string) => void
}

export function ComingSoonPage({ dark, onToggleDark, onNavigate }: ComingSoonPageProps) {
  const [email, setEmail] = useState("")
  const [emailErr, setEmailErr] = useState("")
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    document.title = "Segera Hadir — Gongaji"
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

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const clean = email.trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      setEmailErr("Masukkan alamat email yang valid.")
      return
    }
    setEmailErr("")
    setSubmitted(true)
  }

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

          <section className="gj-cs-grid" aria-labelledby="comingSoonHeading">
            <div className="gj-cs-left">
              <p className="gj-eyebrow">SEGERA HADIR · QR CONTENT</p>
              <h1 id="comingSoonHeading" className="gj-h2">
                Fitur yang akan <span className="gj-accent-purple">segera hadir</span> untukmu
              </h1>
              <p className="gj-small gj-cs-sub">
                Kami sedang menyiapkan pengalaman belajar Islam yang lebih lengkap, interaktif, dan bermakna untuk kamu.
              </p>

              <div className="gj-qr-pill-card">
                <span className="gj-qr-ico" aria-hidden="true">
                  <Svg d={ICON.grid} size={18} />
                </span>
                <div>
                  <strong>QR Kode Terdeteksi ✓</strong>
                  <small>Konten untuk kode ini sedang dalam proses aktivasi tim Gongaji.</small>
                </div>
              </div>
            </div>

            <aside className="gj-form-card gj-cs-card">
              <div className="gj-cs-badge-row">
                <span className="gj-dot" aria-hidden="true" />
                <span>Konten sedang disiapkan</span>
              </div>

              <h2 className="gj-h3">
                Konten <span>belum</span> tersedia
              </h2>
              <p className="gj-small">
                Halaman ini sedang dalam tahap persiapan dan akan segera dapat diakses oleh seluruh pengguna Gongaji App.
              </p>

              <div className="gj-cs-pills">
                <span>
                  <i className="gj-dot" aria-hidden="true" /> Konten disiapkan oleh tim
                </span>
                <span>Coba kembali beberapa waktu lagi</span>
              </div>

              <div className="gj-cs-progress">
                <div className="gj-cs-progress-head">
                  <span>Progress persiapan</span>
                  <b>65%</b>
                </div>
                <div className="gj-cs-track" role="progressbar" aria-valuenow={65} aria-valuemin={0} aria-valuemax={100}>
                  <i style={{ width: "65%" }} />
                </div>
              </div>

              <div className="gj-cs-notif">
                <label htmlFor="csNotifEmail">Beritahu saya saat tersedia</label>
                {submitted ? (
                  <div className="gj-cs-notif-ok" role="status">
                    ✓ Terima kasih! Kami akan memberitahumu melalui <b>{email.trim()}</b>.
                  </div>
                ) : (
                  <form className="gj-cs-notif-row" onSubmit={handleSubmit} noValidate>
                    <input
                      id="csNotifEmail"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Masukkan email aktifmu"
                      autoComplete="email"
                      required
                    />
                    <button type="submit" className="gj-btn">
                      Notifikasi
                    </button>
                  </form>
                )}
                {emailErr ? <span className="gj-field-err">{emailErr}</span> : null}
              </div>

              <p className="gj-cs-foot">
                Butuh bantuan segera? Hubungi{" "}
                <a href={`mailto:${GONGAJI_LINKS.email}`}>{GONGAJI_LINKS.email}</a>
              </p>
            </aside>
          </section>
        </div>
      </main>

      <Footer variant="subpage" email={GONGAJI_LINKS.email} onNavigate={onNavigate} />
    </div>
  )
}

