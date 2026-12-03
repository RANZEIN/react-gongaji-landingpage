import type { MouseEvent } from "react"
import { isPlainLeftClick } from "@/application/hooks/useRouter"
import { GONGAJI_LINKS } from "@/infrastructure/config/gongajiConfig"
import { DownloadDropdown } from "@/presentation/components/ui/DownloadDropdown"
import { ICON, Svg } from "@/presentation/components/ui/Icon"

export interface FooterProps {
  variant?: "landing" | "subpage"
  email?: string
  onNavigate?: (to: string) => void
}

export function Footer({
  variant = "landing",
  email = GONGAJI_LINKS.email,
  onNavigate,
}: FooterProps) {
  const mail = "mailto:" + email
  const prefix = variant === "subpage" ? "/" : ""

  const handleNav = (e: MouseEvent<HTMLAnchorElement>, target: string) => {
    if (onNavigate && target.startsWith("/") && isPlainLeftClick(e)) {
      e.preventDefault()
      onNavigate(target)
    }
  }

  return (
    <>
      {variant === "subpage" ? (
        <section className="gj-sub-cta-wrap" aria-label="Unduh Aplikasi Gongaji">
          <div className="gj-wrap">
            <div className="gj-sub-cta">
              <div>
                <span className="gj-duo-pill">Ekosistem Gongaji · App, Qursus &amp; DonasiQu</span>
                <h2 className="gj-h3">
                  Baca Al-Qur’an &amp; Belajar <span>Lebih Terarah</span>
                </h2>
                <p className="gj-small">
                  Nikmati 25+ fitur ibadah gratis di Gongaji App, kelas live Qursus 5–8 peserta, dan transparansi donasi DonasiQu.
                </p>
              </div>
              <div className="gj-sub-cta-btns">
                <DownloadDropdown variant="pill-white" label="Unduh Gongaji App" align="start" />
                <a className="gj-btn-outline-w" href={GONGAJI_LINKS.qursus} target="_blank" rel="noopener noreferrer">
                  Kenali Qursus
                </a>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <footer className="gj-foot">
        <div className="gj-wrap gj-foot-grid">
          <div>
            <h2 className="gj-h4">
              Baca. Belajar. Berbagi. <span className="gj-foot-dots">#JadiLebihMudah</span>
            </h2>
            <p className="gj-small">
              Membantu siapa pun membaca, belajar, dan berbagi kebaikan bersama Al-Qur’an. DonasiQu dikelola oleh Yayasan Quran Bina Bangsa (Qubba Foundation).
            </p>
            <a className="gj-mail" href={mail}>
              {email}
            </a>
            <span className="gj-contact-meta">
              {GONGAJI_LINKS.whatsapp} · {GONGAJI_LINKS.instagram}
            </span>
            <div className="gj-socials">
              <a href={mail} aria-label="Email Gongaji">
                <Svg d={ICON.mail} size={12} />
              </a>
              <a href={GONGAJI_LINKS.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Gongaji">
                <Svg d={ICON.globe} size={12} />
              </a>
              <a href={GONGAJI_LINKS.playStore} target="_blank" rel="noopener noreferrer" aria-label="Gongaji di Google Play">
                <Svg d={ICON.grid} size={12} />
              </a>
              <a href={GONGAJI_LINKS.qursus} target="_blank" rel="noopener noreferrer" aria-label="Qursus by Gongaji">
                <Svg d={ICON.spark} size={12} />
              </a>
            </div>
          </div>
          <ul>
            <li>
              <a href={`${prefix}#fitur`} onClick={(e) => handleNav(e, `${prefix}#fitur`)}>
                Gongaji App
              </a>
            </li>
            <li>
              <i className="gj-dot" />{" "}
              <a href={GONGAJI_LINKS.qursus} target="_blank" rel="noopener noreferrer">
                Qursus
              </a>{" "}
              <span className="gj-new">Live</span>
            </li>
            <li>
              <a href={`${prefix}#donasiqu`} onClick={(e) => handleNav(e, `${prefix}#donasiqu`)}>
                DonasiQu <span className="gj-soon">Segera</span>
              </a>
            </li>
            <li>
              <a href={GONGAJI_LINKS.playStore} target="_blank" rel="noopener noreferrer">
                Google Play
              </a>
            </li>
            <li>
              <a href={GONGAJI_LINKS.appStore} target="_blank" rel="noopener noreferrer">
                App Store
              </a>
            </li>
          </ul>
          <ul>
            <li>
              <a href={`${prefix}#qursus`} onClick={(e) => handleNav(e, `${prefix}#qursus`)}>
                Pemula 1 – Mahir 2
              </a>
            </li>
            <li>
              <i className="gj-dot" />{" "}
              <a href={`${prefix}#pricing`} onClick={(e) => handleNav(e, `${prefix}#pricing`)}>
                Biaya &amp; Beasiswa
              </a>
            </li>
            <li>
              <a href={`${prefix}#donasiqu`} onClick={(e) => handleNav(e, `${prefix}#donasiqu`)}>
                Program DonasiQu <span className="gj-soon">Segera</span>
              </a>
            </li>
            <li>
              <a
                href={variant === "subpage" ? "/artikel" : "#artikel"}
                onClick={(e) => handleNav(e, variant === "subpage" ? "/artikel" : "#artikel")}
              >
                Artikel Islami <span className="gj-soon">Baru</span>
              </a>
            </li>
          </ul>
          <ul>
            <li>Qubba Foundation</li>
            <li>
              <a href={mail}>Kontak Kami</a>
            </li>
            <li>
              Kemitraan <span className="gj-soon">Mitra</span>
              Kemitraan &amp; Kolaborasi
            </li>
          </ul>
          <p className="gj-copy">© 2026 Gongaji. Semua hak dilindungi.</p>
        </div>
      </footer>
    </>
  )
}

