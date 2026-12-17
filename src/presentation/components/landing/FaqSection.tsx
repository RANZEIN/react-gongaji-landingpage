import { useState } from "react"
import { GONGAJI_LINKS } from "@/infrastructure/config/gongajiConfig"
import { ICON, Svg } from "@/presentation/components/ui/Icon"
import { RevealWords } from "@/presentation/components/ui/RevealWords"

const FAQ_ITEMS = [
  {
    q: "Cara klaim premium untuk pengguna Mushaf Syaamil Qur’an?",
    a: "Kamu bisa klaim langsung lewat halaman Klaim Voucher di web ini atau melalui aplikasi Go Ngaji: buka menu Langganan, pilih varian Mushaf Syaamil yang dimiliki, lalu pindai QR Code pada mushaf milikmu.",
  },
  {
    q: "Apakah jadwal kelas Qursus bisa diubah setelah pembayaran?",
    a: "Setelah pembayaran berhasil, jadwal tidak dapat diubah otomatis melalui sistem. Namun kamu masih bisa menghubungi guru ngaji pendamping untuk mengatur ulang jadwal, maksimal satu kali perubahan.",
  },
  {
    q: "Kapan laporan penyaluran donasi Tebar Mushaf diperbarui?",
    a: "Laporan hasil penyaluran donasi Tebar Mushaf diperbarui setiap akhir bulan bersama dokumentasi penyaluran. Kamu dapat memantaunya secara berkala di dalam aplikasi.",
  },
  {
    q: "Bagaimana cara mengakses Virtual Reality Haji dan Umrah?",
    a: "Fitur simulasi VR Manasik Haji & Umrah dapat diaktifkan gratis selama 3 bulan bagi pemilik Mushaf Syaamil Haji & Umrah melalui halaman Klaim Voucher VR, atau aktif selamanya pada paket Premium di aplikasi.",
  },
  {
    q: "QR Reader tidak bisa digunakan, bagaimana solusinya?",
    a: "Pastikan kamu sudah mengizinkan aplikasi Gongaji untuk mengakses kamera di pengaturan perangkat, lalu pastikan pencahayaan cukup saat memindai QR Code pada mushaf atau buku.",
  },
] as const

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="gj-sec gj-faq" aria-label="Pertanyaan Umum">
      <div className="gj-wrap gj-faq-grid">
        <div className="gj-faq-head" data-rv>
          <p className="gj-eyebrow">
            <RevealWords parts={["FAQ ·", ["PERTANYAAN UMUM", "gj-purplew"]]} />
          </p>
          <h2 className="gj-h2">
            <RevealWords parts={["Masih ada", "\n", "pertanyaan?"]} at={2} />
          </h2>
          <p className="gj-small">
            Tim kami siap membantumu terkait aplikasi, kelas Qursus, klaim voucher mushaf, maupun program DonasiQu.
          </p>
          <div className="gj-btns gj-faq-cta">
            <a className="gj-btn" href={GONGAJI_LINKS.whatsappHref} target="_blank" rel="noopener noreferrer">
              Chat WhatsApp →
            </a>
          </div>
        </div>

        <div className="gj-faq-list" data-rv>
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div key={item.q} className={"gj-faq-item" + (isOpen ? " is-open" : "")}>
                <button
                  type="button"
                  className="gj-faq-q"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
                >
                  <span>{item.q}</span>
                  <span className="gj-faq-ico" aria-hidden="true">
                    <Svg d={ICON.down} size={14} stroke={1.8} />
                  </span>
                </button>
                {isOpen ? <p className="gj-faq-a">{item.a}</p> : null}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

