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
            <RevealWords parts={["Belajar Islam jadi mudah,", "\n", "dalam genggamanmu."]} />
          </h1>
          <div className="gj-hero-foot">
            <p className="gj-fade" style={{ ["--d" as string]: "1.9s" } as CSSProperties}>
              Sahabat perjalanan Al-Qur’an-mu. Platform digital Islami terlengkap untuk membaca, menghafal di Gongaji App, belajar terbimbing di Qursus, dan berbagi lewat DonasiQu.
            </p>
            <div className="gj-btns gj-fade" style={{ ["--d" as string]: "2.05s" } as CSSProperties}>
              <DownloadDropdown variant="pill" label="Unduh Gongaji App" align="center" />
              <a className="gj-ghost" href="#ekosistem">
                Kenali Gongaji
              </a>
            </div>
          </div>
        </div>
        <span className="gj-tag gj-t1 gj-blue">@gongaji.official</span>
        <span className="gj-tag gj-t2 gj-mint">#JadiLebihMudah</span>

        <div ref={showTextRef} id="ekosistem" className="gj-show">
          <p className="gj-eyebrow">
            <RevealWords parts={["TENTANG APLIKASI · SAHABAT PERJALANAN AL-QUR’AN"]} />
          </p>
          <h2 className="gj-h2 gj-big">
            <RevealWords parts={["Solusi cerdas", "\n", ["belajar Qur’an?", "gj-red"], "\n", "Gongaji jawabannya."]} at={4} />
          </h2>
          <p className="gj-body gj-wrapp">
            <RevealWords
              parts={["Dirancang untuk anak-anak, remaja, orang tua, hingga guru ngaji agar membaca, menghafal, dan memahami Al-Qur’an terasa lebih interaktif dan bermakna."]}
              at={12}
            />
          </p>
          <div className="gj-btns gj-late">
            <a className="gj-btn" href="#fitur">
              Jelajahi 25+ Fitur
            </a>
            <a className="gj-ghost" href="#qursus">
              Gabung Qursus
            </a>
          </div>
        </div>
        <span className="gj-tag gj-t3 gj-soontag">Segera Hadir</span>
        <span className="gj-tag gj-t4 gj-ink">50rb+ unduhan</span>
        <div className="gj-updown" aria-hidden="true">
          <Svg d={ICON.up} size={12} />
          <Svg d={ICON.down} size={12} />
        </div>

        <div className="gj-deck" aria-hidden="true">
          {DECK1_ASSETS.map((item, i) => {
            if (item.kind === "cutout") {
              const bgCls =
                item.theme === "sky"
                  ? "gj-s1-sky"
                  : item.theme === "sunburst"
                    ? "gj-s1-sunburst"
                    : "gj-s1-rose"
              return (
                <div
                  key={`${item.path}-${i}`}
                  ref={(el) => {
                    deckRefs.current[i] = el
                  }}
                  className={"gj-card gj-c1 " + bgCls}
                >
                  <img
                    src={asset(item.path)}
                    alt=""
                    width={240}
                    height={254}
                    className={item.float ? "gj-s1-mcut" : "gj-s1-cut"}
                    decoding="async"
                    draggable={false}
                  />
                  <div className={"gj-s1-phead " + (item.darkText ? "gj-s1-pdark" : "")}>
                    <span className={"gj-s1-pill " + (item.inkPill ? "gj-s1-pill-ink" : "")}>{item.badge}</span>
                    {item.sub ? <small>{item.sub}</small> : null}
                  </div>
                </div>
              )
            }
            if (item.kind === "features") {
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
                  </div>
                  <div className="gj-s1-tiles">
                    {item.icons.map((ic) => (
                      <span key={ic} className="gj-s1-tile">
                        <img src={asset(ic)} alt="" width={34} height={34} className="gj-s1-timg" decoding="async" />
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
              const isMint = item.theme === "mint"
              const bgCls = isMint ? "gj-s1-mint" : "gj-s1-dark"
              return (
                <div
                  key={`${item.badge}-${i}`}
                  ref={(el) => {
                    deckRefs.current[i] = el
                  }}
                  className={"gj-card gj-c1 gj-s1 " + bgCls}
                >
                  <div className="gj-s1-top">
                    <span className={"gj-s1-pill " + (isMint ? "gj-s1-pill-ink" : "gj-s1-pill-gold")}>
                      {item.badge}
                    </span>
                  </div>
                  <div className={"gj-s1-heroico " + (isMint ? "is-mint" : "")}>
                    <img src={asset(item.icon)} alt="" width={60} height={60} className="gj-s1-bigico" decoding="async" />
                  </div>
                  <div className={"gj-s1-copy gj-s1-copy-sm " + (isMint ? "gj-s1-copydark" : "")}>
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
