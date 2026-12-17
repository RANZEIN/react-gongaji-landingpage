import { useEffect, useState, type MutableRefObject, type RefObject } from "react"
import { GONGAJI_BALL_ICONS } from "@/infrastructure/content/landingContent"
import { GongajiMarkIcon } from "@/presentation/components/ui/BrandLogo"

export interface InteractiveHoopSectionProps {
  asset: (rel: string) => string
  limeRef: RefObject<HTMLElement>
  limeTrackRef: RefObject<HTMLDivElement>
  pileRef: RefObject<HTMLDivElement>
  ballsRef: MutableRefObject<(HTMLSpanElement | null)[]>
  subscribeHoopScore: (cb: (delta: number) => void) => () => void
}

export function InteractiveHoopSection({
  asset,
  limeRef,
  limeTrackRef,
  pileRef,
  ballsRef,
  subscribeHoopScore,
}: InteractiveHoopSectionProps) {
  const [hoopScore, setHoopScore] = useState(0)
  const [swishTick, setSwishTick] = useState(0)

  useEffect(() => {
    return subscribeHoopScore((delta) => {
      setHoopScore((s) => s + delta)
      setSwishTick((t) => t + 1)
    })
  }, [subscribeHoopScore])
  return (
    <section ref={limeRef} className="gj-sec gj-lime-sec" aria-label="Ajakan Ekosistem Gongaji">
      <div className="gj-lime">
        <span className="gj-water" aria-hidden="true">
          GONGAJI
        </span>
        <div className="gj-marquee">
          <div ref={limeTrackRef} className="gj-mtrack">
            {[0, 1].map((rep) => (
              <span key={rep} className="gj-mrun" aria-hidden={rep === 1}>
                Baca. Belajar. Istiqamah.
                <span className="gj-mthumbs">
                  <i style={{ background: "#5145B9" }} />
                  <img src={asset("app/screen-gongaji.webp")} alt="" width={44} height={44} loading="lazy" decoding="async" />
                  <img src={asset("app/app-quran.webp")} alt="" width={44} height={44} loading="lazy" decoding="async" />
                  <small>#JADILEBIHMUDAH</small>
                </span>
                Tilawah, Hafalan &amp; Ibadah di Go Ngaji
                <span className="gj-mthumbs">
                  <img src={asset("mentors/mentor-center.webp")} alt="" width={44} height={44} loading="lazy" decoding="async" />
                </span>
                Kelas Mengaji Qursus · Terbimbing
                <span className="gj-mthumbs">
                  <img src={asset("mentors/qursus-murid.webp")} alt="" width={44} height={44} loading="lazy" decoding="async" />
                </span>
                Qu-Lib · 300+ Buku Islami &amp; Tafsir
                <span className="gj-mthumbs">
                  <img src={asset("mentors/teaching-mushaf.webp")} alt="" width={44} height={44} loading="lazy" decoding="async" />
                </span>
              </span>
            ))}
          </div>
        </div>
        <div ref={pileRef} className="gj-pilebox">
          <div className="gj-hoop-hud" aria-live="polite">
            <span className="gj-hoop-score">
              🏀 Skor <b>{hoopScore}</b>
            </span>
            <small key={swishTick} className={swishTick > 0 ? "gj-swish-pop" : ""}>
              {swishTick > 0 ? "Masuk! +1" : "Tarik & lempar ke ring"}
            </small>
          </div>
          <div className={"gj-hoop" + (swishTick > 0 ? " is-swish" : "")} key={"hoop-" + swishTick} aria-hidden="true">
            <div className="gj-hoop-board">
              <span className="gj-hoop-sq" />
            </div>
            <div className="gj-hoop-rim" />
            <svg className="gj-hoop-net" viewBox="0 0 114 70" fill="none" aria-hidden="true">
              <path d="M6 2L22 66H92L108 2" stroke="rgba(255,255,255,.92)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M24 2L38 66M45 2L54 66M69 2L60 66M90 2L76 66" stroke="rgba(255,255,255,.78)" strokeWidth="2" strokeLinecap="round" />
              <path d="M12 22H102M17 44H97" stroke="rgba(255,255,255,.72)" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          {GONGAJI_BALL_ICONS.map((item, i) => (
            <span
              key={item.label}
              ref={(el) => {
                ballsRef.current[i] = el
              }}
              className="gj-ball"
              title={item.label}
            >
              {item.kind === "mark" ? (
                <GongajiMarkIcon size={34} />
              ) : (
                <img src={asset(item.path)} alt={item.label} width={42} height={42} loading="lazy" decoding="async" draggable={false} />
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
