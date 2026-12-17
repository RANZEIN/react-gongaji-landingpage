import { useState } from "react"
import { GONGAJI_LINKS } from "@/infrastructure/config/gongajiConfig"
import { ICON, Svg } from "@/presentation/components/ui/Icon"
import { RevealWords } from "@/presentation/components/ui/RevealWords"

const FAQ_ITEMS = [
  {
    q: "Bagaimana cara klaim voucher Mushaf Syaamil?",
    a: "Isi formulir di halaman Klaim Voucher pada web ini, atau pindai QR Code mushaf langsung dari menu Langganan di aplikasi Gongaji.",
  },
  {
    q: "Apakah jadwal kelas Qursus bisa diubah?",
    a: "Jadwal tidak berubah otomatis di sistem, tetapi kamu bisa menghubungi guru ngaji untuk mengatur ulang maksimal satu kali.",
  },
  {
    q: "Kapan laporan donasi Tebar Mushaf diperbarui?",
    a: "Laporan dan dokumentasi penyaluran diperbarui setiap akhir bulan dan bisa dipantau langsung di dalam aplikasi.",
  },
  {
    q: "Bagaimana cara mengakses VR Haji & Umrah?",
    a: "Pemilik Mushaf Syaamil Haji & Umrah bisa mengaktifkan akses gratis 3 bulan lewat halaman Klaim Voucher VR, atau berlangganan Premium di aplikasi.",
  },
  {
    q: "Bagaimana jika QR Reader tidak bisa memindai?",
    a: "Pastikan izin kamera untuk aplikasi Gongaji sudah aktif di pengaturan HP dan pencahayaan cukup terang saat memindai.",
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

