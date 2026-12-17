"use client"

import { useEffect, useRef, useState, type MouseEvent, type RefObject } from "react"
import { handleInternalNav } from "@/application/hooks/useRouter"
import { NAV_ITEMS } from "@/infrastructure/content/landingContent"
import { BrandLogo } from "@/presentation/components/ui/BrandLogo"
import { DownloadDropdown } from "@/presentation/components/ui/DownloadDropdown"
import { ICON, Svg } from "@/presentation/components/ui/Icon"

const PROGRAM_MENU_ITEMS = [
  {
    label: "Qursus",
    desc: "Kelas mengaji live terbimbing pengajar",
    href: "#qursus",
    icon: ICON.spark,
    soon: false,
  },
  {
    label: "DonasiQu",
    desc: "Kanal sedekah, zakat & wakaf transparan",
    href: "#donasiqu",
    icon: ICON.heart,
    soon: true,
  },
] as const

const VOUCHER_MENU_ITEMS = [
  {
    label: "Klaim Voucher",
    desc: "Aktivasi voucher QuLib Premium & VR",
    href: "/claim-voucher",
    matchPaths: ["/claim-voucher", "/claim-voucher-vr"],
    icon: ICON.book,
  },
  {
    label: "Panduan Premium App",
    desc: "Cara tingkatkan ke Premium di aplikasi",
    href: "/claim-voucher-premium",
    icon: ICON.spark,
  },
] as const

export interface NavbarProps {
  variant?: "landing" | "subpage"
  navRef?: RefObject<HTMLElement>
  dark: boolean
  onToggleDark: () => void
  onNavigate?: (to: string) => void
}

export function Navbar({
  variant = "landing",
  navRef,
  dark,
  onToggleDark,
  onNavigate,
}: NavbarProps) {
  const [subpageSolid, setSubpageSolid] = useState(false)
  const [openMenu, setOpenMenu] = useState<"program" | "voucher" | "mobile" | null>(null)
  const headerInnerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (variant !== "subpage") return
    const onScroll = () => setSubpageSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [variant])

  useEffect(() => {
    if (!openMenu) return
    const onPointerDown = (e: globalThis.MouseEvent) => {
      if (headerInnerRef.current && !headerInnerRef.current.contains(e.target as Node)) {
        setOpenMenu(null)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null)
    }
    document.addEventListener("mousedown", onPointerDown)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("mousedown", onPointerDown)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [openMenu])

  const handleNav = (e: MouseEvent<HTMLAnchorElement>, target: string) => {
    setOpenMenu(null)
    handleInternalNav(e, target, onNavigate)
  }

  const cleanPath =
    typeof window !== "undefined" ? (window.location.pathname.replace(/\/+$/, "") || "/").toLowerCase() : "/"
  const isArticleRoute = cleanPath.startsWith("/artikel")
  const isVoucherActive = (entry: (typeof VOUCHER_MENU_ITEMS)[number]) =>
    "matchPaths" in entry
      ? (entry.matchPaths as readonly string[]).includes(cleanPath)
      : cleanPath === entry.href
    const isVoucherRoute = VOUCHER_MENU_ITEMS.some(isVoucherActive)

    const renderProgramItems = () =>
      PROGRAM_MENU_ITEMS.map((entry) => {
        if (entry.soon) {
          return (
            <div
              key={entry.label}
              role="menuitem"
              aria-disabled="true"
              className="gj-nav-menu-item is-soon"
            >
              <span className="gj-nav-menu-ico" aria-hidden="true">
                <Svg d={entry.icon} size={15} />
              </span>
              <span className="gj-nav-menu-body">
                <span className="gj-nav-menu-row">
                  <strong>{entry.label}</strong>
                  <span className="gj-nav-soon">Segera Hadir</span>
                </span>
                <small>{entry.desc}</small>
              </span>
            </div>
          )
        }

        const target = variant === "subpage" ? "/" + entry.href : entry.href
        return (
          <a
            key={entry.href}
            href={target}
            role="menuitem"
            className="gj-nav-menu-item"
            onClick={(e) => handleNav(e, target)}
          >
            <span className="gj-nav-menu-ico" aria-hidden="true">
              <Svg d={entry.icon} size={15} />
            </span>
            <span className="gj-nav-menu-body">
              <span className="gj-nav-menu-row">
                <strong>{entry.label}</strong>
              </span>
              <small>{entry.desc}</small>
            </span>
            <span className="gj-nav-menu-arrow" aria-hidden="true">
              <Svg d={ICON.right} size={13} stroke={1.8} />
            </span>
          </a>
        )
      })

    const renderVoucherItems = () =>
      VOUCHER_MENU_ITEMS.map((entry) => {
        const active = isVoucherActive(entry)
        return (
          <a
            key={entry.href}
            href={entry.href}
            role="menuitem"
            aria-current={active ? "page" : undefined}
            className={"gj-nav-menu-item" + (active ? " is-current" : "")}
            onClick={(e) => handleNav(e, entry.href)}
          >
            <span className="gj-nav-menu-ico" aria-hidden="true">
              <Svg d={entry.icon} size={15} />
            </span>
            <span className="gj-nav-menu-body">
              <span className="gj-nav-menu-row">
                <strong>{entry.label}</strong>
              </span>
              <small>{entry.desc}</small>
            </span>
            <span className="gj-nav-menu-arrow" aria-hidden="true">
              <Svg d={ICON.right} size={13} stroke={1.8} />
            </span>
          </a>
        )
      })

    const brandHref = variant === "subpage" ? "/" : "#top"
    const cls = variant === "subpage" ? `gj-nav gj-subnav${subpageSolid ? " gj-solid" : ""}` : "gj-nav"

    return (
      <header ref={variant === "landing" ? navRef : undefined} className={cls}>
        <div ref={headerInnerRef} className="gj-nav-inner">
          <a className="gj-brand" href={brandHref} onClick={(e) => handleNav(e, brandHref)} aria-label="Gongaji — Beranda">
            <BrandLogo dark={dark} />
          </a>
          <nav className="gj-links" aria-label="Navigasi utama">
            {NAV_ITEMS.map((item) => {
              const isMail = item.href.startsWith("mailto:")
              const target =
                variant === "subpage"
                  ? item.label === "Artikel"
                    ? "/artikel"
                    : isMail
                      ? item.href
                      : "/" + item.href
                  : item.href
              const isCurrent = variant === "subpage" && item.label === "Artikel" && isArticleRoute

              return (
                <a
                  key={item.label}
                  className={"gj-link" + (isCurrent ? " is-current" : "")}
                  href={target}
                  aria-current={isCurrent ? "page" : undefined}
                  onClick={(e) => handleNav(e, target)}
                >
                  {item.live ? <i className="gj-dot" aria-hidden="true" /> : null}
                  {item.label}
                </a>
              )
            })}

            <div className="gj-nav-drop">
              <button
                type="button"
                className={"gj-link gj-nav-trigger" + (openMenu === "program" ? " is-open" : "")}
                aria-expanded={openMenu === "program"}
                aria-haspopup="menu"
                onClick={() => setOpenMenu((prev) => (prev === "program" ? null : "program"))}
              >
                Program
                <Svg d={ICON.down} size={13} stroke={1.8} />
              </button>
              {openMenu === "program" ? (
                <div className="gj-nav-menu" role="menu" aria-label="Program Ekosistem Gongaji">
                  <div className="gj-nav-menu-head">
                    <span>Program Gongaji</span>
                    <small>{PROGRAM_MENU_ITEMS.length} program</small>
                  </div>
                  <div className="gj-nav-menu-list">{renderProgramItems()}</div>
                </div>
              ) : null}
            </div>

            <div className="gj-nav-drop">
              <button
                type="button"
                className={
                  "gj-link gj-nav-trigger" +
                    (openMenu === "voucher" ? " is-open" : "") +
                  (isVoucherRoute ? " is-current" : "")
                }
                aria-expanded={openMenu === "voucher"}
                aria-haspopup="menu"
                onClick={() => setOpenMenu((prev) => (prev === "voucher" ? null : "voucher"))}
              >
                Voucher
                <Svg d={ICON.down} size={13} stroke={1.8} />
              </button>
                { openMenu === "voucher" ? (
                  <div className="gj-nav-menu" role="menu" aria-label="Layanan Voucher Gongaji">
                    <div className="gj-nav-menu-head">
                      <span>Voucher &amp; Premium</span>
                      <small>2 layanan</small>
                    </div>
                    <div className="gj-nav-menu-list">{renderVoucherItems()}</div>
                  </div>
                ) : null}
            </div>
          </nav>

          <div className="gj-tools">
            <div className="gj-nav-drop gj-nav-mobile-only">
              <button
                type="button"
                className={"gj-round" + (isVoucherRoute ? " is-current" : "")}
                aria-label="Menu Program & Voucher"
                aria-expanded={openMenu === "mobile"}
                aria-haspopup="menu"
                onClick={() => setOpenMenu((prev) => (prev === "mobile" ? null : "mobile"))}
              >
                <Svg d={openMenu === "mobile" ? ICON.close : ICON.menu} size={15} />
              </button>
              {openMenu === "mobile" ? (
              <div className="gj-nav-menu is-mobile" role="menu" aria-label="Menu Program dan Voucher Gongaji">
                <div className="gj-nav-menu-head">
                  <span>Program Gongaji</span>
                  <small>{PROGRAM_MENU_ITEMS.length} program</small>
                </div>
                <div className="gj-nav-menu-list">{renderProgramItems()}</div>
                <div className="gj-nav-menu-head">
                  <span>Voucher &amp; Premium</span>
                  <small>2 layanan</small>
                </div>
                <div className="gj-nav-menu-list">{renderVoucherItems()}</div>
              </div>
            ) : null}
          </div>

          <DownloadDropdown variant="icon" align="end" />
          <button
            type="button"
            className="gj-round"
            aria-label={dark ? "Aktifkan tema terang" : "Aktifkan tema gelap"}
            aria-pressed={dark}
            onClick={onToggleDark}
          >
            <Svg d={ICON.sun} size={15} />
          </button>
        </div>
          </div>
      </header>
    )
  }
