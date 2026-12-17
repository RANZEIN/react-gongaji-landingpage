import "@/presentation/styles/subpages.css"

import { useEffect } from "react"
import { handleInternalNav } from "@/application/hooks/useRouter"
import { buildAssetResolver, GONGAJI_LINKS } from "@/infrastructure/config/gongajiConfig"
import { Footer } from "@/presentation/components/layout/Footer"
import { Navbar } from "@/presentation/components/layout/Navbar"
import { DownloadDropdown } from "@/presentation/components/ui/DownloadDropdown"
import { ICON, Svg } from "@/presentation/components/ui/Icon"
import { TestimonialRotatorCard } from "@/presentation/components/ui/TestimonialRotatorCard"

const UPGRADE_STEPS = [
  {
    num: 1,
    title: "Unduh",
    desc: "aplikasi Gongaji melalui Google Play atau App Store.",
  },
  {
    num: 2,
    title: "Masuk",
    desc: "ke akun Gongaji menggunakan email dan kata sandi yang sudah terdaftar.",
  },
  {
    num: 3,
    title: "Pilih paket Premium",
    desc: "yang tersedia sesuai kebutuhanmu, lalu selesaikan pembayaran langsung di dalam aplikasi.",
  },
] as const

export interface ClaimVoucherPremiumPageProps {
  dark: boolean
  onToggleDark: () => void
  onNavigate?: (to: string) => void
  assetBase?: string
}

export function ClaimVoucherPremiumPage({
  dark,
  onToggleDark,
  onNavigate,
  assetBase = "/assets/",
}: ClaimVoucherPremiumPageProps) {
  const asset = buildAssetResolver(assetBase)

  useEffect(() => {
    document.title = "Tingkatkan ke Premium — Gongaji"
    return () => {
      document.title = "Gongaji — Jalani hari bersama Al-Qur’an"
    }
  }, [])

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    handleInternalNav(e, target, onNavigate)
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
            <div className="gj-subroute-tabs" role="navigation" aria-label="Pilihan klaim voucher">
              <a
                href="/claim-voucher"
                className="gj-cat-pill"
                onClick={(e) => handleNav(e, "/claim-voucher")}
              >
                QuLib Premium
              </a>
              <a
                href="/claim-voucher-vr"
                className="gj-cat-pill"
                onClick={(e) => handleNav(e, "/claim-voucher-vr")}
              >
                VR Haji &amp; Umrah
              </a>
              <a
                href="/claim-voucher-premium"
                className="gj-cat-pill is-on"
                onClick={(e) => handleNav(e, "/claim-voucher-premium")}
              >
                Panduan Premium App
              </a>
            </div>
          </div>

          <section className="gj-claim-grid" aria-label="Panduan Upgrade Premium Gongaji">
            <div className="gj-claim-left">
              <h1 className="gj-h2">
                Silakan tingkatkan ke <span className="gj-accent-purple">Premium</span> lewat aplikasi
              </h1>
              <p className="gj-sub-lead">
                Akses seluruh buku QuLib, audio qari, dan fitur belajar tanpa batas langsung dari perangkatmu.
              </p>
              <div className="gj-voucher-pass">
                <div className="gj-voucher-pass-bar">
                  <span>Gongaji App Premium</span>
                  <span>iOS &amp; Android</span>
                </div>
                <div className="gj-voucher-pass-meta">
                  <div>
                    <small>Aktivasi</small>
                    <strong>Dalam Aplikasi</strong>
                  </div>
                  <div>
                    <small>Perpustakaan</small>
                    <strong>300+ Buku QuLib</strong>
                  </div>
                  <div>
                    <small>Sinkronisasi</small>
                    <strong>Semua Perangkat</strong>
                  </div>
                </div>
              </div>
              <TestimonialRotatorCard />
            </div>

            <div className="gj-form-card gj-upgrade-card">
              <div className="gj-upgrade-ico" aria-hidden="true">
                <Svg d={ICON.spark} size={20} />
              </div>
              <h2 className="gj-h4">Tingkatkan ke Premium</h2>
              <p className="gj-small">
                Saat ini peningkatan ke paket Premium belum dilakukan lewat web. Ikuti 3 langkah berikut dari aplikasi Gongaji:
              </p>

              <ol className="gj-step-list">
                {UPGRADE_STEPS.map((st) => (
                  <li key={st.num}>
                    <span className="gj-step-num">{st.num}</span>
                    <span>
                      <strong>{st.title}</strong> {st.desc}
                    </span>
                  </li>
                ))}
              </ol>

              <div className="gj-upgrade-actions">
                <DownloadDropdown variant="pill" label="Unduh Gongaji App" align="start" />
                <div className="gj-store-row">
                  <a
                    className="gj-store-badge"
                    href={GONGAJI_LINKS.playStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Unduh Gongaji App di Google Play"
                  >
                    <img src={asset("badges/google-play.svg")} alt="" height={40} decoding="async" />
                  </a>
                  <a
                    className="gj-store-badge"
                    href={GONGAJI_LINKS.appStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Unduh Gongaji App di App Store"
                  >
                    <img src={asset("badges/app-store.svg")} alt="" height={40} decoding="async" />
                  </a>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer variant="subpage" email={GONGAJI_LINKS.email} onNavigate={onNavigate} />
    </div>
  )
}

