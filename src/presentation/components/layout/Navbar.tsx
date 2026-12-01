"use client"

import { useEffect, useState, type MouseEvent, type RefObject } from "react"
import { isPlainLeftClick } from "@/application/hooks/useRouter"
import { NAV_ITEMS } from "@/infrastructure/content/landingContent"
import { BrandLogo } from "@/presentation/components/ui/BrandLogo"
import { DownloadDropdown } from "@/presentation/components/ui/DownloadDropdown"
import { ICON, Svg } from "@/presentation/components/ui/Icon"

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

  useEffect(() => {
    if (variant !== "subpage") return
    const onScroll = () => setSubpageSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [variant])

  const handleNav = (e: MouseEvent<HTMLAnchorElement>, target: string) => {
    if (!onNavigate || !target.startsWith("/")) return
    if (isPlainLeftClick(e)) {
      e.preventDefault()
      onNavigate(target)
    }
  }

  const brandHref = variant === "subpage" ? "/" : "#top"
  const cls = variant === "subpage" ? `gj-nav gj-subnav${subpageSolid ? " gj-solid" : ""}` : "gj-nav"

  return (
    <header ref={variant === "landing" ? navRef : undefined} className={cls}>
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
          const isCurrent = variant === "subpage" && item.label === "Artikel"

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
      </nav>
      <div className="gj-tools">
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
    </header>
  )
}
