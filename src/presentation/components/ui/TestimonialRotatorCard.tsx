import { useEffect, useState } from "react"
import { PUBLIC_TESTIMONY_API } from "@/infrastructure/config/gongajiConfig"

export interface TestimonyItem {
  quote: string
  name: string
  position: string
  avatar: string
  stars: number
}

const FALLBACK_TESTIMONIALS: readonly TestimonyItem[] = [
  {
    quote:
      "QuLib premium benar-benar mengubah cara saya belajar Al-Qur’an. Fitur-fiturnya lengkap, rapi, dan nyaman dipakai setiap hari.",
    name: "Ahmad Hidayat",
    position: "Mahasiswa UIN Jakarta",
    avatar: "AH",
    stars: 5,
  },
  {
    quote:
      "Murottal, target tilawah, dan materi di Gongaji App sangat membantu menjaga konsistensi membaca Al-Qur’an di tengah kesibukan.",
    name: "Budi Santoso",
    position: "Pengguna Gongaji App",
    avatar: "BS",
    stars: 5,
  },
]

interface RawTestimony {
  testimony_description?: string
  testimony_user_name?: string
  testimony_user_position?: string
  testimony_star?: number
}

/** Displays rotating live testimonials from Gongaji Public API with graceful fallback. */
export function TestimonialRotatorCard() {
  const [items, setItems] = useState<readonly TestimonyItem[]>(FALLBACK_TESTIMONIALS)
  const [index, setIndex] = useState(0)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    const ctrl = new AbortController()
    fetch(PUBLIC_TESTIMONY_API, { signal: ctrl.signal, headers: { Accept: "application/json" } })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("Failed"))))
      .then((json: { status?: boolean; data?: RawTestimony[] }) => {
        if (json?.status && Array.isArray(json.data) && json.data.length > 0) {
          const parsed: TestimonyItem[] = json.data
            .filter((d) => d.testimony_description && d.testimony_user_name)
            .map((d) => {
              const name = (d.testimony_user_name || "Sahabat Gongaji").trim()
              return {
                quote: (d.testimony_description || "").trim(),
                name,
                position: (d.testimony_user_position || "Pengguna Gongaji").trim(),
                avatar: name.slice(0, 2).toUpperCase(),
                stars: Math.min(Math.max(d.testimony_star || 5, 1), 5),
              }
            })
          if (parsed.length > 0) {
            setItems(parsed)
            setIndex(0)
          }
        }
      })
      .catch(() => {
        // Fallback ke testimoni bawaan bila jaringan/API belum terjangkau
      })
    return () => ctrl.abort()
  }, [])

  useEffect(() => {
    if (items.length <= 1 || expanded) return
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length)
      setExpanded(false)
    }, 5200)
    return () => window.clearInterval(timer)
  }, [items.length, expanded])

  const current = items[index] ?? FALLBACK_TESTIMONIALS[0]
  const isLong = current.quote.length > 220
  const displayedQuote = isLong && !expanded ? `${current.quote.slice(0, 220).trim()}…` : current.quote

  return (
    <div className="gj-claim-testi" aria-live="polite">
      <div className="gj-claim-stars" aria-label={`Rating ${current.stars} dari 5`}>
        {"★".repeat(current.stars)}
        {"☆".repeat(5 - current.stars)}
      </div>
      <p className="gj-claim-quote">
        “{displayedQuote}”
        {isLong ? (
          <button
            type="button"
            className="gj-claim-seemore"
            onClick={() => setExpanded((v) => !v)}
          >
            {expanded ? " Ringkas" : " Lihat selengkapnya"}
          </button>
        ) : null}
      </p>
      <div className="gj-claim-author">
        <div className="gj-claim-avatar" aria-hidden="true">
          {current.avatar}
        </div>
        <div>
          <strong>{current.name}</strong>
          <small>{current.position}</small>
        </div>
      </div>
    </div>
  )
}

