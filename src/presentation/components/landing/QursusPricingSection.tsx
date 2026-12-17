import type { MouseEvent } from "react"
import { handleInternalNav } from "@/application/hooks/useRouter"
import { GONGAJI_LINKS } from "@/infrastructure/config/gongajiConfig"
import { ICON, Svg } from "@/presentation/components/ui/Icon"
import { RevealWords } from "@/presentation/components/ui/RevealWords"

export interface QursusPricingSectionProps {
  onNavigate?: (to: string) => void
}

export function QursusPricingSection({ onNavigate }: QursusPricingSectionProps) {
  const handleVoucher = (e: MouseEvent<HTMLAnchorElement>) => {
    handleInternalNav(e, "/claim-voucher", onNavigate)
  }

  return (
    <section id="pricing" className="gj-sec gj-price" aria-label="Biaya Program Qursus">
      <div className="gj-wrap gj-price-grid">
        <div data-rv>
          <span className="gj-eye">
            <Svg d={ICON.spark} size={15} />
          </span>
          <h2 className="gj-h3">
            <RevealWords parts={["Biaya Qursus"]} />
          </h2>
          <p className="gj-small gj-wrapp">
            <RevealWords
              parts={["Biaya seragam untuk semua level (Pemula 1 – Mahir 2). Sudah termasuk kelas live 3 bulan, evaluasi berkala, rapor, dan sertifikat."]}
              at={2}
            />
          </p>
          <div className="gj-btns gj-price-cta">
            <a className="gj-btn" href={GONGAJI_LINKS.qursusSignup} target="_blank" rel="noopener noreferrer">
              Daftar Qursus →
            </a>
            <a className="gj-ghost" href="/claim-voucher" onClick={handleVoucher}>
              Klaim Voucher Mushaf
            </a>
          </div>
        </div>
        <div className="gj-plans" data-rv>
          <div className="gj-plan gj-p1">
            <small>Bayar Penuh</small>
            <b>
              <sup>Rp</sup>699<small>rb</small>
            </b>
            <em>Per level · Hemat Rp51.000</em>
          </div>
          <div className="gj-plan gj-p2">
            <small>Bertahap</small>
            <span className="gj-pop-pill">Populer</span>
            <b>
              <sup>Rp</sup>750<small>rb</small>
            </b>
            <em>Cicilan 3× selama 3 bulan</em>
          </div>
          <div className="gj-plan gj-p3">
            <small>Beasiswa</small>
            <b>
              <sup>Rp</sup>0<small>/batch</small>
            </b>
            <em>Kuota khusus Pemula 1–3</em>
          </div>
        </div>
      </div>
    </section>
  )
}

