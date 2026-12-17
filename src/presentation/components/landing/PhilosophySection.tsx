import type { CSSProperties, MutableRefObject, RefObject } from "react"
import { DECK2_CARDS, DOODLES } from "@/infrastructure/content/landingContent"
import { GongajiMarkIcon } from "@/presentation/components/ui/BrandLogo"
import { ICON, Svg } from "@/presentation/components/ui/Icon"
import { IPhoneFrame } from "@/presentation/components/ui/PhoneMockup"
import { RevealWords } from "@/presentation/components/ui/RevealWords"

export interface PhilosophySectionProps {
  height: string
  asset: (rel: string) => string
  s2Ref: RefObject<HTMLElement>
  pin2Ref: RefObject<HTMLDivElement>
  whetherRef: RefObject<HTMLDivElement>
  visionRef: RefObject<HTMLDivElement>
  folderRef: RefObject<HTMLDivElement>
  deck2Refs: MutableRefObject<(HTMLDivElement | null)[]>
}

export function PhilosophySection({
  height,
  asset,
  s2Ref,
  pin2Ref,
  whetherRef,
  visionRef,
  folderRef,
  deck2Refs,
}: PhilosophySectionProps) {
  return (
    <section
      ref={s2Ref}
      className="gj-stage gj-stage-s2"
      style={{ ["--gj-vh" as string]: height } as CSSProperties}
      aria-label="Filosofi Gongaji"
    >
      <div ref={pin2Ref} className="gj-pin" style={{ height }}>
        <div ref={whetherRef} className="gj-whether">
          <p className="gj-ink-text">
            {"Dari pengingat waktu Subuh".split(" ").map((w, i) => (
              <span key={"a" + i}>
                <span className="gj-sw">{w}</span>{" "}
              </span>
            ))}
            <br />
            {"hingga menutup hari dengan".split(" ").map((w, i) => (
              <span key={"b" + i}>
                <span className="gj-sw">{w}</span>{" "}
              </span>
            ))}
            <span className="gj-sw gj-mintw">tilawah</span>{" "}
            <span className="gj-sw">dan dzikir,</span>{" "}
            <span className="gj-chip gj-sw">
              <img src={asset("icons/tafsir.webp")} alt="" width={44} height={44} loading="lazy" decoding="async" />
            </span>{" "}
            <span className="gj-sw">Gongaji App</span>
            <br />
            {"hadir menemani setiap".split(" ").map((w, i) => (
              <span key={"c" + i}>
                <span className="gj-sw">{w}</span>{" "}
              </span>
            ))}
            <span className="gj-chip gj-sw">
              <img src={asset("icons/doa.webp")} alt="" width={44} height={44} loading="lazy" decoding="async" />
            </span>{" "}
            <span className="gj-sw">langkah</span>{" "}
            <span className="gj-sw">ibadahmu.</span>
          </p>
          <div className="gj-iconrow" aria-hidden="true">
            <Svg d={ICON.book} size={14} />
            <Svg d={ICON.grid} size={14} />
            <Svg d={ICON.heart} size={14} />
          </div>
          <span className="gj-tag gj-ink gj-t6">Mudah &amp; Gratis</span>
          <span className="gj-tag gj-blue gj-t7">Nyaman Setiap Hari</span>
        </div>

        <div ref={folderRef} className="gj-folder" aria-hidden="true">
          <div className="gj-folder-tab">
            <span>Aplikasi</span>
            <b>
              <i className="gj-dot" /> Gongaji App
            </b>
          </div>
          <div className="gj-folder-bar">
            <span>Teman Ibadah Harian</span>
          </div>
        </div>

        <div ref={visionRef} className="gj-vision">
          <span className="gj-eye">
            <GongajiMarkIcon size={20} />
          </span>
          <h2 className="gj-h2 gj-mid">
            <RevealWords parts={["Konsisten ngaji,", "\n", "mulai dari satu ayat."]} />
          </h2>
          <p className="gj-small gj-wrapv">
            <RevealWords
              parts={["Lanjutkan bacaan terakhir, pasang target tilawah & hafalan harian, dengarkan murottal, dan baca 300+ buku Islami di Qu-Lib—bahkan saat offline."]}
              at={7}
            />
          </p>
          <a className="gj-textlink gj-late" href="#fitur">
            Lihat semua fitur
          </a>
        </div>

        <div className="gj-doodles" aria-hidden="true">
          {DOODLES.slice(0, 9).map((d, i) => (
            <span key={i} className="gj-doodle" style={{ ["--i" as string]: i } as CSSProperties}>
              <Svg d={d} size={40} stroke={1.3} />
            </span>
          ))}
        </div>

        <div className="gj-deck" aria-hidden="true">
          {DECK2_CARDS.map((card, j) => {
            if (card.kind === "info") {
              return (
                <div
                  key="info"
                  ref={(el) => {
                    deck2Refs.current[j] = el
                  }}
                  className="gj-card gj-info"
                >
                  <span className="gj-info-dot" />
                  <b>
                    Go Ngaji
                    <br />
                    App
                  </b>
                  <small>4.8★ · Ibadah Harian</small>
                  <p>Mushaf digital, target tilawah &amp; hafalan, audio murottal, Qu-Lib, &amp; jadwal shalat.</p>
                </div>
              )
            }
            if (card.kind === "tilawah") {
              return (
                <div
                  key={card.kind}
                  ref={(el) => {
                    deck2Refs.current[j] = el
                  }}
                  className="gj-card gj-c2 gj-s2 gj-s2-purple"
                >
                  <div className="gj-s2-top">
                    <span className="gj-s2-pill">{card.badge}</span>
                    <img src={asset(card.icon)} alt="" width={44} height={44} className="gj-s2-ico" loading="lazy" decoding="async" />
                  </div>
                  <div className="gj-s2-copy">
                    <b>{card.title}</b>
                    <small>{card.sub}</small>
                  </div>
                  <div className="gj-s2-foot">
                    <div className="gj-s2-bar">
                      <i style={{ width: "72%" }} />
                    </div>
                    <span>{card.meta}</span>
                  </div>
                </div>
              )
            }
            if (card.kind === "murottal") {
              return (
                <div
                  key={card.kind}
                  ref={(el) => {
                    deck2Refs.current[j] = el
                  }}
                  className="gj-card gj-c2 gj-s2 gj-s2-rose"
                >
                  <div className="gj-s2-top">
                    <span className="gj-s2-pill">{card.badge}</span>
                    <img
                      src={asset(card.icon)}
                      alt=""
                      width={44}
                      height={44}
                      className="gj-s2-ico"
                      style={{ borderRadius: "50%", objectFit: "cover", objectPosition: "top center" }}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="gj-s2-copy">
                    <b>{card.title}</b>
                    <small>{card.sub}</small>
                  </div>
                  <div className="gj-s2-foot">
                    <div className="gj-s2-wave">
                      {[42, 76, 56, 94, 68, 86, 48, 72, 60, 40].map((h, wi) => (
                        <i key={wi} style={{ height: `${h}%` }} />
                      ))}
                    </div>
                    <span>{card.meta}</span>
                  </div>
                </div>
              )
            }
            if (card.kind === "photo") {
              return (
                <div
                  key={card.kind}
                  ref={(el) => {
                    deck2Refs.current[j] = el
                  }}
                  className="gj-card gj-c2 gj-s2 gj-s2-sky"
                >
                  <div className="gj-s2-top">
                    <span className="gj-s2-pill">{card.badge}</span>
                  </div>
                  <IPhoneFrame className="gj-s2-phonebox" croppedBottom islandSize="xs">
                    <img src={asset(card.photo)} alt="" width={160} height={110} loading="lazy" decoding="async" draggable={false} />
                  </IPhoneFrame>
                  <div className="gj-s2-copy">
                    <b>{card.title}</b>
                    <small>{card.sub}</small>
                  </div>
                </div>
              )
            }
            if (card.kind === "features") {
              return (
                <div
                  key={card.kind}
                  ref={(el) => {
                    deck2Refs.current[j] = el
                  }}
                  className="gj-card gj-c2 gj-s2 gj-s2-teal"
                >
                  <div className="gj-s2-grid">
                    {card.icons.map((ic) => (
                      <span key={ic} className="gj-s2-tile">
                        <img src={asset(ic)} alt="" width={34} height={34} loading="lazy" decoding="async" />
                      </span>
                    ))}
                  </div>
                  <div className="gj-s2-copy">
                    <b>{card.title}</b>
                    <small>{card.sub}</small>
                  </div>
                </div>
              )
            }
            if (card.kind === "rapor") {
              return (
                <div
                  key={card.kind}
                  ref={(el) => {
                    deck2Refs.current[j] = el
                  }}
                  className="gj-card gj-c2 gj-s2 gj-s2-dark"
                >
                  <div className="gj-s2-top">
                    <span className="gj-s2-pill gj-s2-pill-gold">{card.badge}</span>
                  </div>
                  <div className="gj-s2-blist">
                    {card.levels.map((lv, li) => (
                      <span key={lv} className={li === 0 ? "on" : ""}>
                        {lv}
                      </span>
                    ))}
                  </div>
                  <div className="gj-s2-copy">
                    <b>{card.title}</b>
                    <small>{card.sub}</small>
                  </div>
                </div>
              )
            }
            return (
              <div
                key={card.kind}
                ref={(el) => {
                  deck2Refs.current[j] = el
                }}
                className="gj-card gj-c2 gj-s2 gj-s2-gold"
              >
                <div className="gj-s2-top">
                  <span className="gj-s2-pill gj-s2-pill-ink">{card.badge}</span>
                  <img src={asset(card.icon)} alt="" width={44} height={44} className="gj-s2-ico" loading="lazy" decoding="async" />
                </div>
                <div className="gj-s2-copy">
                  <b>{card.title}</b>
                  <small>{card.sub}</small>
                </div>
                <div className="gj-s2-foot">
                  <span className="gj-s2-ver">{card.meta}</span>
                </div>
              </div>
            )
          })}
        </div>
        <span className="gj-tag gj-orange gj-t8">@gongaji.app</span>
      </div >
    </section >
  )
}
