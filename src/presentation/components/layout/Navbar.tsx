"use client"

import { useEffect, useRef, useState, type MouseEvent, type RefObject } from "react"
import { handleInternalNav } from "@/application/hooks/useRouter"
import { NAV_ITEMS } from "@/infrastructure/content/landingContent"
import { BrandLogo } from "@/presentation/components/ui/BrandLogo"
import { DownloadDropdown } from "@/presentation/components/ui/DownloadDropdown"
import { ICON, Svg } from "@/presentation/components/ui/Icon"

const PROGRAM_MENU_ITEMS = [
  {
    label: "Tebar Mushaf",
    desc: "Wakaf Al-Qur'an bersama Wakaf Salman",
    href: "/tebar-mushaf",
    badge: "Wakaf",
    icon: ICON.heart,
  },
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
  {
    label: "Segera Hadir",
    desc: "Info fitur baru & notifikasi rilis",
    href: "/coming-soon",
    icon: ICON.globe,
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
  const [openMenu, setOpenMenu] = useState<"program" | "mobile" | null>(null)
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
  const isEntryActive = (entry: (typeof PROGRAM_MENU_ITEMS)[number]) =>
    "matchPaths" in entry
      ? (entry.matchPaths as readonly string[]).includes(cleanPath)
      : cleanPath === entry.href
  const isProgramRoute = PROGRAM_MENU_ITEMS.some(isEntryActive)

  const renderProgramItems = () =>
    PROGRAM_MENU_ITEMS.map((entry) => {
      const active = isEntryActive(entry)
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
              {"badge" in entry && entry.badge ? <span className="gj-new">{entry.badge}</span> : null}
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
              className={
                "gj-link gj-nav-trigger" +
                (openMenu === "program" ? " is-open" : "") +
                (isProgramRoute ? " is-current" : "")
              }
              aria-expanded={openMenu === "program"}
              aria-haspopup="menu"
              onClick={() => setOpenMenu((prev) => (prev === "program" ? null : "program"))}
            >
              Program
              <Svg d={ICON.down} size={13} stroke={1.8} />
            </button>
            {openMenu === "program" ? (
              <div className="gj-nav-menu" role="menu" aria-label="Program dan Voucher Gongaji">
                <div className="gj-nav-menu-head">
                  <span>Program &amp; Layanan</span>
                  <small>4 layanan</small>
                </div>
                <div className="gj-nav-menu-list">{renderProgramItems()}</div>
              </div>
            ) : null}
          </div>
        </nav>

        <div className="gj-tools">
          <div className="gj-nav-drop gj-nav-mobile-only">
            <button
              type="button"
              className="gj-round"
              aria-label="Menu Program & Navigasi"
              aria-expanded={openMenu === "mobile"}
              aria-haspopup="menu"
              onClick={() => setOpenMenu((prev) => (prev === "mobile" ? null : "mobile"))}
            >
              <Svg d={ICON.grid} size={14} />
            </button>
            {openMenu === "mobile" ? (
              <div className="gj-nav-menu is-mobile" role="menu" aria-label="Menu Navigasi dan Program">
                <div className="gj-nav-menu-head">
                  <span>Menu &amp; Program</span>
                  <small>Gongaji</small>
                </div>
                <div className="gj-nav-menu-sec">Bagian Halaman</div>
                <div className="gj-nav-mobile-pills">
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
                    const pillActive = variant === "subpage" && item.label === "Artikel" && isArticleRoute
                    return (
                      <a
                        key={item.label}
                        href={target}
                        role="menuitem"
                        aria-current={pillActive ? "page" : undefined}
                        className={"gj-nav-mobile-pill" + (pillActive ? " is-current" : "")}
                        onClick={(e) => handleNav(e, target)}
                      >
                        {item.label}
                      </a>
                    )
                  })}
                </div>
                <div className="gj-nav-menu-sec">Program &amp; Layanan</div>
                <div className="gj-nav-menu-list">{renderProgramItems()}</div>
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
