import type { CSSProperties, MutableRefObject, RefObject } from "react"
import { DECK1_ASSETS } from "@/infrastructure/content/landingContent"
import { DownloadDropdown } from "@/presentation/components/ui/DownloadDropdown"
import { ICON, Svg } from "@/presentation/components/ui/Icon"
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
      className="gj-stage"
      style={{ height: `calc(${height} * 3.4)` }}
      aria-label="Pembuka Gongaji"
    >
      <div ref={pin1Ref} className="gj-pin" style={{ height }}>
        <div ref={heroTextRef} className="gj-hero">
          <h1 className="gj-h1">
            <RevealWords parts={["Jalani hari bersama", "\n", "Al-Qur’an."]} />
          </h1>
          <div className="gj-hero-foot">
            <p className="gj-fade" style={{ ["--d" as string]: "1.9s" } as CSSProperties}>
              Gongaji adalah ekosistem digital Muslim: aplikasi tilawah harian Gongaji App, kelas belajar mengaji Qursus, dan platform kebaikan DonasiQu.
            </p>
            <div className="gj-btns gj-fade" style={{ ["--d" as string]: "2.05s" } as CSSProperties}>
              <DownloadDropdown variant="pill" label="Unduh Gongaji App" align="center" />
              <a className="gj-ghost" href="#ekosistem">
                Kenali Gongaji
              </a>
            </div>
          </div>
        </div>
        <span className="gj-tag gj-t1 gj-blue">@gongaji.app</span>
        <span className="gj-tag gj-t2 gj-mint">#JadiLebihMudah</span>

        <div ref={showTextRef} id="ekosistem" className="gj-show">
          <p className="gj-eyebrow">
            <RevealWords parts={["APA ITU GONGAJI · EKOSISTEM DIGITAL"]} />
          </p>
          <h2 className="gj-h2 gj-big">
            <RevealWords parts={["Berawal dari app,", "\n", ["tumbuh jadi", "gj-red"], "\n", "ekosistem Qur'an."]} at={4} />
          </h2>
          <p className="gj-body gj-wrapp">
            <RevealWords
              parts={["Dimulai dari Gongaji App sebagai teman tilawah harian, kini hadir dua sub-brand resmi: Qursus untuk belajar mengaji dan DonasiQu untuk berbagi."]}
              at={12}
            />
          </p>
          <div className="gj-btns gj-late">
            <a className="gj-btn" href="#fitur">
              Lihat Fitur App
            </a>
            <a className="gj-ghost" href="#qursus">
              Jelajahi Sub-Brand
            </a>
          </div>
        </div>
        <span className="gj-tag gj-t3 gj-redtag">@qursus · @donasiqu</span>
        <span className="gj-tag gj-t4 gj-ink">50rb+ unduhan</span>
        <div className="gj-updown" aria-hidden="true">
          <Svg d={ICON.up} size={12} />
          <Svg d={ICON.down} size={12} />
        </div>

        <div className="gj-deck" aria-hidden="true">
          {DECK1_ASSETS.map((item, i) => {
            if (item.kind === "cutout") {
              const bgCls = item.theme === "sky" ? "gj-s1-sky" : "gj-s1-rose"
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
                        <img src={asset(ic)} alt="" width={34} height={34} className="gj-s1-timg" />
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
                    <img src={asset(item.icon)} alt="" width={38} height={38} className="gj-s1-ico" />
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
              const isSun = item.theme === "sunburst"
              const isLight = isMint || isSun
              const bgCls = isMint ? "gj-s1-mint" : isSun ? "gj-s1-sunburst" : item.theme === "dark" ? "gj-s1-dark" : "gj-s1-teal"
              return (
                <div
                  key={`${item.badge}-${i}`}
                  ref={(el) => {
                    deckRefs.current[i] = el
                  }}
                  className={"gj-card gj-c1 gj-s1 " + bgCls}
                >
                  <div className="gj-s1-top">
                    <span className={"gj-s1-pill " + (isLight ? "gj-s1-pill-ink" : item.theme === "dark" ? "gj-s1-pill-gold" : "")}>
                      {item.badge}
                    </span>
                  </div>
                  <div className={"gj-s1-heroico " + (isLight ? "is-mint" : "")}>
                    {"icon" in item && item.icon ? (
                      <img src={asset(item.icon)} alt="" width={60} height={60} className="gj-s1-bigico" />
                    ) : (
                      <Svg d={ICON.heart} size={28} stroke={1.7} />
                    )}
                  </div>
                  <div className={"gj-s1-copy gj-s1-copy-sm " + (isLight ? "gj-s1-copydark" : "")}>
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
                <div className="gj-s1-phone">
                  <img src={asset(item.path)} alt="" width={216} height={240} className="gj-s1-screen" draggable={false} />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
