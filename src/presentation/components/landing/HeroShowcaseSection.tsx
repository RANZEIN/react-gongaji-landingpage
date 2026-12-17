import type { CSSProperties, MutableRefObject, RefObject } from "react"
import { DECK1_ASSETS } from "@/infrastructure/content/landingContent"
import { DownloadDropdown } from "@/presentation/components/ui/DownloadDropdown"
import { ICON, Svg } from "@/presentation/components/ui/Icon"
import { IPhoneFrame } from "@/presentation/components/ui/PhoneMockup"
import { RevealWords } from "@/presentation/components/ui/RevealWords"

export interface HeroShowcaseSectionProps {
  height: string
  asset: (rel: string) => string
  s1Ref: RefObject<HTMLElement>
  pin1Ref: RefObject<HTMLDivElement>
  heroTextRef: RefObject<HTMLDivElement>
  showTextRef: RefObject<HTMLDivElement>
  deckRefs: MutableRefObject<(HTMLDivElement | null)[]>
}

export function HeroShowcaseSection({
  height,
  asset,
  s1Ref,
  pin1Ref,
  heroTextRef,
  showTextRef,
  deckRefs,
}: HeroShowcaseSectionProps) {
  return (
    <section
      ref={s1Ref}
      id="top"
      className="gj-stage gj-stage-s1"
      style={{ ["--gj-vh" as string]: height } as CSSProperties}
      aria-label="Pembuka Gongaji"
    >
      <div ref={pin1Ref} className="gj-pin" style={{ height }}>
        <div ref={heroTextRef} className="gj-hero">
          <h1 className="gj-h1">
            <RevealWords parts={["Jalani hari bersama", "\n", "Al-Qur’an."]} />
          </h1>
          <div className="gj-hero-foot">
            <p className="gj-fade" style={{ ["--d" as string]: "1.9s" } as CSSProperties}>
              Aplikasi kebiasaan ibadah harian untuk membantumu konsisten tilawah, hafalan, dzikir, dan shalat tepat waktu.
            </p>
            <div className="gj-btns gj-fade" style={{ ["--d" as string]: "2.05s" } as CSSProperties}>
                <DownloadDropdown variant="pill" label="Unduh Go Ngaji" align="center" placement="top" />
                <a className="gj-ghost" href="#fitur">
                  Kenali Go Ngaji
                </a>
            </div>
          </div>
        </div>
        <span className="gj-tag gj-t1 gj-blue">@gongaji.official</span>
        <span className="gj-tag gj-t2 gj-mint">#JadiLebihMudah</span>

          <div ref={showTextRef} className="gj-show">
            <p className="gj-eyebrow">
              <RevealWords parts={["TENTANG GO NGAJI"]} />
            </p>
            <h2 className="gj-h2 gj-big">
              <RevealWords parts={["Teman ibadah harian", "\n", ["yang tenang dan", "gj-red"], "\n", "menyenangkan."]} at={4} />
            </h2>
            <p className="gj-body gj-wrapp">
              <RevealWords
                parts={["Go Ngaji membantumu membangun kebiasaan ngaji, tilawah, hafalan, dzikir, hingga belajar terbimbing di Qursus tanpa tekanan."]}
                at={12}
              />
            </p>
            {/* <div className="gj-btns gj-late">
            <a className="gj-btn" href="#fitur">
              Jelajahi Fitur
            </a>
            <a className="gj-ghost" href="#qursus">
              Gabung Qursus
            </a>
          </div> */}
          </div>
          <span className="gj-tag gj-t3 gj-soontag">iOS &amp; Android</span>
          <span className="gj-tag gj-t4 gj-ink">Rating 4.8★</span>
          <div className="gj-updown" aria-hidden="true">
            <Svg d={ICON.up} size={12} />
            <Svg d={ICON.down} size={12} />
          </div>

          <div className="gj-deck" aria-hidden="true">
            {DECK1_ASSETS.map((item, i) => {
              if (item.kind === "tilawah") {
                return (
                  <div
                    key={`${item.kind}-${i}`}
                    ref={(el) => {
                      deckRefs.current[i] = el
                    }}
                    className="gj-card gj-c1 gj-s1 gj-s1-sunburst"
                  >
                    <div className="gj-s1-top">
                      <span className="gj-s1-pill gj-s1-pill-ink">{item.badge}</span>
                      <img src={asset(item.icon)} alt="" width={36} height={36} className="gj-s1-ico" decoding="async" />
                    </div>
                    <div className="gj-s1-copy gj-s1-copydark">
                      <b>{item.title}</b>
                      <small>{item.sub}</small>
                    </div>
                    <div className="gj-s1-foot">
                      <div className="gj-s1-bar">
                        <i style={{ width: `${item.pct}%` }} />
                      </div>
                      <span>{item.meta}</span>
                    </div>
                  </div>
                )
              }
              if (item.kind === "hafalan") {
                return (
                  <div
                    key={`${item.kind}-${i}`}
                    ref={(el) => {
                      deckRefs.current[i] = el
                    }}
                    className="gj-card gj-c1 gj-s1 gj-s1-sky"
                  >
                    <div className="gj-s1-top">
                      <span className="gj-s1-pill">{item.badge}</span>
                      <img src={asset(item.icon)} alt="" width={36} height={36} className="gj-s1-ico" decoding="async" />
                    </div>
                    <div className="gj-s1-copy">
                      <b>{item.title}</b>
                      <small>{item.sub}</small>
                    </div>
                    <div className="gj-s1-chips">
                      {item.chips.map((c) => (
                        <span key={c}>{c}</span>
                      ))}
                    </div>
                  </div>
                )
              }
              if (item.kind === "article") {
                return (
                  <div
                    key={`${item.kind}-${i}`}
                    ref={(el) => {
                      deckRefs.current[i] = el
                    }}
                    className="gj-card gj-c1 gj-s1 gj-s1-rose"
                  >
                    <div className="gj-s1-top">
                      <span className="gj-s1-pill">{item.badge}</span>
                      <img src={asset(item.icon)} alt="" width={36} height={36} className="gj-s1-ico" decoding="async" />
                    </div>
                    <div className="gj-s1-note">
                      <strong>{item.noteTitle}</strong>
                      <small>{item.noteLines}</small>
                    </div>
                    <div className="gj-s1-copy gj-s1-copy-sm">
                      <b>{item.title}</b>
                      <small>{item.sub}</small>
                    </div>
                  </div>
                )
              }
              if (item.kind === "steps") {
                return (
                  <div
                    key={`${item.kind}-${i}`}
                    ref={(el) => {
                      deckRefs.current[i] = el
                    }}
                    className="gj-card gj-c1 gj-s1 gj-s1-dark"
                  >
                    <div className="gj-s1-top">
                      <span className="gj-s1-pill gj-s1-pill-gold">{item.badge}</span>
                      <img src={asset(item.icon)} alt="" width={34} height={34} className="gj-s1-ico" decoding="async" />
                    </div>
                    <div className="gj-s1-steps">
                      {item.steps.map((st, si) => (
                        <span key={st} className={si === 0 ? "is-on" : ""}>
                          {st}
                        </span>
                      ))}
                    </div>
                    <div className="gj-s1-copy gj-s1-copy-sm">
                      <b>{item.title}</b>
                      <small>{item.sub}</small>
                    </div>
                  </div>
                )
              }
              if (item.kind === "asmaul") {
                return (
                  <div
                    key={`${item.kind}-${i}`}
                    ref={(el) => {
                      deckRefs.current[i] = el
                    }}
                    className="gj-card gj-c1 gj-s1 gj-s1-coral"
                  >
                    <div className="gj-s1-top">
                      <span className="gj-s1-pill">{item.badge}</span>
                      <img src={asset(item.icon)} alt="" width={36} height={36} className="gj-s1-ico" decoding="async" />
                    </div>
                    <div className="gj-s1-asmaul">
                      {item.names.map((nm) => (
                        <span key={nm}>{nm}</span>
                      ))}
                    </div>
                    <div className="gj-s1-copy gj-s1-copy-sm">
                      <b>{item.title}</b>
                      <small>{item.sub}</small>
                    </div>
                  </div>
                )
              }
              if (item.kind === "qulib") {
                return (
                  <div
                    key={`${item.kind}-${i}`}
                    ref={(el) => {
                      deckRefs.current[i] = el
                    }}
                    className="gj-card gj-c1 gj-s1 gj-s1-teal"
                  >
                    <div className="gj-s1-top">
                      <span className="gj-s1-pill">{item.badge}</span>
                      <img src={asset(item.icon)} alt="" width={38} height={38} className="gj-s1-ico" decoding="async" />
                    </div>
                    <div className="gj-s1-copy">
                      <b>{item.title}</b>
                      <small>{item.sub}</small>
                    </div>
                    <div className="gj-s1-chips">
                      {item.chips.map((c) => (
                        <span key={c}>{c}</span>
                      ))}
                    </div>
                  </div>
                )
              }
              if (item.kind === "showcase") {
                return (
                  <div
                    key={`${item.badge}-${i}`}
                    ref={(el) => {
                      deckRefs.current[i] = el
                    }}
                    className="gj-card gj-c1 gj-s1 gj-s1-mint"
                  >
                    <div className="gj-s1-top">
                      <span className="gj-s1-pill gj-s1-pill-ink">{item.badge}</span>
                    </div>
                    <div className="gj-s1-heroico is-mint">
                      <img src={asset(item.icon)} alt="" width={60} height={60} className="gj-s1-bigico" decoding="async" />
                    </div>
                    <div className="gj-s1-copy gj-s1-copy-sm gj-s1-copydark">
                      <b>{item.title}</b>
                      <small>{item.sub}</small>
                    </div>
                  </div>
                )
              }
              return (
                <div
                  key={`${item.kind}-${i}`}
                  ref={(el) => {
                    deckRefs.current[i] = el
                  }}
                  className="gj-card gj-c1 gj-s1-app"
                >
                  <div className="gj-s1-apphead">
                    <span className="gj-s1-pill gj-s1-pill-indigo">{item.badge}</span>
                    <span className="gj-s1-pill gj-s1-pill-gold">{item.rating}</span>
                  </div>
                  <IPhoneFrame className="gj-s1-phone" croppedBottom islandSize="sm">
                    <img src={asset(item.path)} alt="" width={216} height={240} className="gj-s1-screen" decoding="async" draggable={false} />
                  </IPhoneFrame>
                </div>
              )
            })}
          </div>
        </div>
    </section>
  )
}
