import "@/presentation/styles/subpages.css"

import { useEffect, useState, type FormEvent } from "react"
import { handleInternalNav } from "@/application/hooks/useRouter"
import {
  GONGAJI_LINKS,
  VOUCHER_CLAIM_API_BASE,
  VOUCHER_TYPE_IDS,
} from "@/infrastructure/config/gongajiConfig"
import { Footer } from "@/presentation/components/layout/Footer"
import { Navbar } from "@/presentation/components/layout/Navbar"
import { ICON, Svg } from "@/presentation/components/ui/Icon"
import { TestimonialRotatorCard } from "@/presentation/components/ui/TestimonialRotatorCard"

export type ClaimVoucherMode = "standard" | "vr"
type MushafVariantKey = keyof typeof VOUCHER_TYPE_IDS

interface ModeConfig {
  titleTag: string
  headingLead: string
  headingHighlight: string
  headingTail: string
  leadDesc: string
  passLabel: string
  duration: string
  eligibility: string
  badge: string
  formTitle: string
  formDesc: string
  options: readonly { value: MushafVariantKey; label: string }[]
  defaultSuccess: string
}

const CLAIM_MODES: Record<ClaimVoucherMode, ModeConfig> = {
  standard: {
    titleTag: "Klaim Voucher QuLib Premium — Gongaji",
    headingLead: "Voucher aktivasi ",
    headingHighlight: "QuLib Premium",
    headingTail: " selama 1 tahun",
    leadDesc: "Nikmati akses penuh ke 300+ buku Islami di QuLib langsung dari akun Gongaji kamu.",
    passLabel: "QuLib Premium Pass",
    duration: "1 Tahun",
    eligibility: "Mushaf Syaamil",
    badge: "Promo Terbatas",
    formTitle: "Khusus pemilik varian Mushaf Syaamil",
    formDesc: "Isi data diri di bawah untuk mengaktifkan akses QuLib Premium secara gratis.",
    options: [{ value: "OTHER", label: "Mushaf Lainnya" }],
    defaultSuccess:
      "Voucher premium kamu berhasil diklaim. Kode aktivasi akan dikirimkan ke email dan WhatsApp kamu dalam waktu maksimal 24 jam.",
  },
  vr: {
    titleTag: "Klaim Voucher Virtual Reality — Gongaji",
    headingLead: "Voucher aktivasi ",
    headingHighlight: "Virtual Reality",
    headingTail: " selama 3 bulan",
    leadDesc: "Pelajari tata cara manasik Haji dan Umrah secara interaktif melalui simulasi Virtual Reality.",
    passLabel: "VR Manasik Pass",
    duration: "3 Bulan",
    eligibility: "Edisi Haji & Umrah",
    badge: "Promo Terbatas",
    formTitle: "Khusus pemilik Mushaf Syaamil Haji & Umrah",
    formDesc: "Isi data diri di bawah untuk mendapatkan akses simulasi Virtual Reality Haji & Umrah gratis.",
    options: [{ value: "HAJI-UMRAH", label: "Mushaf Haji dan Umrah" }],
    defaultSuccess:
      "Voucher Virtual Reality kamu berhasil diklaim. Kode aktivasi akan dikirimkan ke email dan WhatsApp kamu dalam waktu maksimal 24 jam.",
  },
}

const TERMS_LIST = [
  "Voucher hanya berlaku untuk pengguna baru yang belum pernah melakukan klaim voucher sebelumnya.",
  "Setiap pengguna hanya dapat melakukan klaim voucher satu kali.",
  "Voucher tidak dapat diuangkan atau dipindahtangankan.",
  "Kode aktivasi akan dikirimkan ke email dan WhatsApp yang didaftarkan dalam waktu maksimal 24 jam.",
  "Gongaji berhak membatalkan klaim voucher apabila ditemukan kecurangan atau pelanggaran syarat dan ketentuan.",
  "Dengan melakukan klaim voucher, kamu menyetujui kebijakan privasi dan ketentuan layanan Gongaji.",
] as const

export interface ClaimVoucherPageProps {
  mode: ClaimVoucherMode
  dark: boolean
  onToggleDark: () => void
  onNavigate?: (to: string) => void
}

export function ClaimVoucherPage({ mode, dark, onToggleDark, onNavigate }: ClaimVoucherPageProps) {
  const cfg = CLAIM_MODES[mode]

  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [whatsapp, setWhatsapp] = useState("")
  const [mushafVariant, setMushafVariant] = useState<string>(cfg.options[0]?.value ?? "")
  const [errors, setErrors] = useState<{
    fullName?: string
    email?: string
    whatsapp?: string
    mushafVariant?: string
  }>({})
  const [submitting, setSubmitting] = useState(false)
  const [modalState, setModalState] = useState<{ kind: "success" | "error"; message: string } | null>(null)
  const [termsOpen, setTermsOpen] = useState(false)

  useEffect(() => {
    document.title = cfg.titleTag
    setMushafVariant(cfg.options[0]?.value ?? "")
    setErrors({})
    return () => {
      document.title = "Gongaji — Jalani hari bersama Al-Qur’an"
    }
  }, [cfg])

  useEffect(() => {
    if (!modalState && !termsOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModalState(null)
        setTermsOpen(false)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [modalState, termsOpen])

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    handleInternalNav(e, target, onNavigate)
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const nextErrors: typeof errors = {}
    const trimmedName = fullName.trim()
    const trimmedEmail = email.trim()
    const digitsWa = whatsapp.replace(/[^0-9]/g, "")

    if (trimmedName.length < 2) nextErrors.fullName = "Nama lengkap minimal 2 karakter"
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) nextErrors.email = "Format email tidak valid"
    if (digitsWa.length < 10) nextErrors.whatsapp = "Nomor WhatsApp minimal 10 digit"
    if (!mushafVariant || !(mushafVariant in VOUCHER_TYPE_IDS)) {
      nextErrors.mushafVariant = "Silakan pilih varian mushaf"
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const voucherId = VOUCHER_TYPE_IDS[mushafVariant as MushafVariantKey]
    const apiFormData = new FormData()
    apiFormData.append("user_full_name", trimmedName)
    apiFormData.append("user_email", trimmedEmail)
    apiFormData.append("user_telp", digitsWa)
    apiFormData.append("mushaf", mushafVariant)

    setSubmitting(true)
    try {
      const res = await fetch(`${VOUCHER_CLAIM_API_BASE}/${voucherId}`, {
        method: "POST",
        body: apiFormData,
        headers: { Accept: "application/json" },
      })
      const payload = (await res.json().catch(() => ({}))) as { message?: string }
      if (!res.ok) {
        setModalState({
          kind: "error",
          message: payload.message || "Terjadi kesalahan saat memproses klaim voucher. Silakan coba lagi.",
        })
        return
      }
      setModalState({
        kind: "success",
        message: payload.message || cfg.defaultSuccess,
      })
      setFullName("")
      setEmail("")
      setWhatsapp("")
    } catch {
      setModalState({
        kind: "error",
        message: "Tidak dapat terhubung ke layanan klaim voucher. Periksa koneksi internetmu lalu coba lagi.",
      })
    } finally {
      setSubmitting(false)
    }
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
                className={"gj-cat-pill" + (mode === "standard" ? " is-on" : "")}
                onClick={(e) => handleNav(e, "/claim-voucher")}
              >
                QuLib Premium
              </a>
              <a
                href="/claim-voucher-vr"
                className={"gj-cat-pill" + (mode === "vr" ? " is-on" : "")}
                onClick={(e) => handleNav(e, "/claim-voucher-vr")}
              >
                VR Haji &amp; Umrah
              </a>
              <a
                href="/claim-voucher-premium"
                className="gj-cat-pill"
                onClick={(e) => handleNav(e, "/claim-voucher-premium")}
              >
                Panduan Premium App
              </a>
            </div>
          </div>

          <section className="gj-claim-grid" aria-label="Klaim Voucher Gongaji">
            <div className="gj-claim-left">
              <h1 className="gj-h2">
                {cfg.headingLead}
                <span className="gj-accent-purple">{cfg.headingHighlight}</span>
                {cfg.headingTail}
              </h1>
              <p className="gj-sub-lead">{cfg.leadDesc}</p>
              <div className="gj-voucher-pass">
                <div className="gj-voucher-pass-bar">
                  <span>{cfg.passLabel}</span>
                  <span>{cfg.badge}</span>
                </div>
                <div className="gj-voucher-pass-meta">
                  <div>
                    <small>Masa Aktif</small>
                    <strong>{cfg.duration}</strong>
                  </div>
                  <div>
                    <small>Khusus Pemilik</small>
                    <strong>{cfg.eligibility}</strong>
                  </div>
                  <div>
                    <small>Pengiriman Kode</small>
                    <strong>Maks. 24 Jam</strong>
                  </div>
                </div>
              </div>
              <TestimonialRotatorCard />
            </div>

            <div className="gj-form-card">
              <div className="gj-form-head">
                <h2 className="gj-h4">{cfg.formTitle}</h2>
                <p className="gj-small">{cfg.formDesc}</p>
              </div>

              <form className="gj-form-stack" onSubmit={handleSubmit} noValidate>
                <div className="gj-input-row">
                  <div className="gj-field">
                    <label htmlFor="claimFullName">Nama lengkap</label>
                    <input
                      id="claimFullName"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Masukkan nama lengkap"
                      autoComplete="name"
                      required
                    />
                    {errors.fullName ? <span className="gj-field-err">{errors.fullName}</span> : null}
                  </div>

                  <div className="gj-field">
                    <label htmlFor="claimEmail">Email</label>
                    <input
                      id="claimEmail"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Masukkan email aktif"
                      autoComplete="email"
                      required
                    />
                    {errors.email ? <span className="gj-field-err">{errors.email}</span> : null}
                  </div>
                </div>

                <div className="gj-field">
                  <label htmlFor="claimWhatsapp">Nomor WhatsApp</label>
                  <input
                    id="claimWhatsapp"
                    type="tel"
                    inputMode="numeric"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value.replace(/[^0-9]/g, ""))}
                    placeholder="Contoh: 08123456789"
                    autoComplete="tel"
                    required
                  />
                  {errors.whatsapp ? <span className="gj-field-err">{errors.whatsapp}</span> : null}
                </div>

                <div className="gj-field">
                  <label htmlFor="claimVariant">Varian mushaf</label>
                  <select
                    id="claimVariant"
                    value={mushafVariant}
                    onChange={(e) => setMushafVariant(e.target.value)}
                    required
                  >
                    <option value="">Pilih Varian Mushaf</option>
                    {cfg.options.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  {errors.mushafVariant ? <span className="gj-field-err">{errors.mushafVariant}</span> : null}
                </div>

                <p className="gj-terms-note">
                  Dengan mengklik tombol <b>Klaim voucher</b>, kamu menyetujui{" "}
                  <button type="button" className="gj-inline-link" onClick={() => setTermsOpen(true)}>
                    Syarat &amp; Ketentuan
                  </button>{" "}
                  klaim voucher serta kebijakan privasi Gongaji.
                </p>

                <button type="submit" className="gj-btn gj-btn-full" disabled={submitting}>
                  {submitting ? "Memproses..." : "Klaim Voucher"}
                </button>
              </form>
            </div>
          </section>
        </div>
      </main>

      {modalState ? (
        <div
          className="gj-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="claimResultTitle"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalState(null)
          }}
        >
          <div className="gj-modal-card">
            <button
              type="button"
              className="gj-modal-close"
              aria-label="Tutup pop up"
              onClick={() => setModalState(null)}
            >
              ×
            </button>
            <div className={"gj-modal-ico " + (modalState.kind === "success" ? "is-ok" : "is-err")}>
              {modalState.kind === "success" ? "✓" : "!"}
            </div>
            <h3 id="claimResultTitle" className="gj-h4">
              {modalState.kind === "success" ? "Voucher berhasil diklaim!" : "Klaim gagal"}
            </h3>
            <p className="gj-small">{modalState.message}</p>
            <button type="button" className="gj-btn" onClick={() => setModalState(null)}>
              Tutup
            </button>
          </div>
        </div>
      ) : null}

      {termsOpen ? (
        <div
          className="gj-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="claimTermsTitle"
          onClick={(e) => {
            if (e.target === e.currentTarget) setTermsOpen(false)
          }}
        >
          <div className="gj-modal-card is-wide">
            <button
              type="button"
              className="gj-modal-close"
              aria-label="Tutup syarat dan ketentuan"
              onClick={() => setTermsOpen(false)}
            >
              ×
            </button>
            <div className="gj-modal-ico is-info">i</div>
            <h3 id="claimTermsTitle" className="gj-h4">
              Syarat dan Ketentuan
            </h3>
            <ol className="gj-terms-list">
              {TERMS_LIST.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ol>
            <div className="gj-modal-actions">
              <a
                className="gj-ghost"
                href="/term-condition-claim-voucher"
                target="_blank"
                rel="noopener noreferrer"
              >
                Baca versi lengkap
              </a>
              <button type="button" className="gj-btn" onClick={() => setTermsOpen(false)}>
                Tutup
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <Footer variant="subpage" email={GONGAJI_LINKS.email} onNavigate={onNavigate} />
    </div>
  )
}

