"use client"

import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react"
import { GONGAJI_LINKS } from "@/data/gongaji"

export type DownloadDropdownVariant = "icon" | "pill" | "pill-white" | "chip"
export type DownloadDropdownAlign = "start" | "center" | "end"
export type DownloadDropdownPlacement = "bottom" | "top"

export interface DownloadDropdownProps {
  variant?: DownloadDropdownVariant
  label?: string
  align?: DownloadDropdownAlign
  placement?: DownloadDropdownPlacement
  className?: string
  ariaLabel?: string
}

const DOWNLOAD_OPTIONS = [
  {
    id: "play-store",
    name: "Google Play",
    meta: "Android · Rating 4,8★",
    href: GONGAJI_LINKS.playStore,
    kind: "play" as const,
  },
  {
    id: "app-store",
    name: "App Store",
    meta: "iPhone & iPad · Rating 4,9★",
    href: GONGAJI_LINKS.appStore,
    kind: "apple" as const,
  },
] as const

export function DownloadDropdown({
  variant = "pill",
  label = "Unduh Gongaji App",
  align = variant === "icon" ? "end" : "start",
  placement = "bottom",
  className = "",
  ariaLabel = "Pilih platform unduh Gongaji App",
}: DownloadDropdownProps) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const menuId = useId()

  useEffect(() => {
    if (!open) return

    const onPointerDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }

    document.addEventListener("pointerdown", onPointerDown)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("pointerdown", onPointerDown)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [open])

  const focusItem = (index: number) => {
    const count = DOWNLOAD_OPTIONS.length
    const next = ((index % count) + count) % count
    itemRefs.current[next]?.focus()
  }

  const onTriggerKeyDown = (e: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault()
      const startIndex = e.key === "ArrowUp" ? DOWNLOAD_OPTIONS.length - 1 : 0
      setOpen(true)
      window.requestAnimationFrame(() => focusItem(startIndex))
    }
  }

  const onMenuKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const currentIndex = itemRefs.current.findIndex((el) => el === document.activeElement)
    if (e.key === "ArrowDown") {
      e.preventDefault()
      focusItem(currentIndex + 1)
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      focusItem(currentIndex - 1)
    } else if (e.key === "Home") {
      e.preventDefault()
      focusItem(0)
    } else if (e.key === "End") {
      e.preventDefault()
      focusItem(DOWNLOAD_OPTIONS.length - 1)
    } else if (e.key === "Tab") {
      setOpen(false)
    }
  }

  const triggerClass =
    variant === "icon"
      ? "gj-round gj-dl-icon-btn"
      : variant === "pill-white"
        ? "gj-btn gj-btn-w gj-dl-trigger"
        : variant === "chip"
          ? "gj-chipbtn gj-dl-trigger gj-dl-chip"
          : "gj-btn gj-dl-trigger"

  return (
    <div ref={wrapRef} className={"gj-dl-wrap" + (open ? " is-open" : "") + (className ? " " + className : "")}>
      <button
        ref={triggerRef}
        type="button"
        className={triggerClass}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={variant === "icon" ? ariaLabel : undefined}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={onTriggerKeyDown}
      >
        {variant === "icon" ? (
          <svg viewBox="0 0 24 24" width={15} height={15} fill="none" aria-hidden="true">
            <path
              d="M12 4v11M7 10l5 5 5-5M5 19h14"
              stroke="currentColor"
              strokeWidth={1.6}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          <>
            <span>{label}</span>
            <svg viewBox="0 0 16 16" width={12} height={12} fill="none" className="gj-dl-chev" aria-hidden="true">
              <path
                d="M4 6l4 4 4-4"
                stroke="currentColor"
                strokeWidth={1.7}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </>
        )}
      </button>

      {open ? (
        <div
          id={menuId}
          role="menu"
          aria-label="Pilih platform unduhan"
          className={`gj-dl-menu is-${align} is-${placement}`}
          onKeyDown={onMenuKeyDown}
        >
          <div className="gj-dl-head">Pilih Platform</div>
          {DOWNLOAD_OPTIONS.map((opt, idx) => (
            <a
              key={opt.id}
              ref={(el) => {
                itemRefs.current[idx] = el
              }}
              role="menuitem"
              href={opt.href}
              target="_blank"
              rel="noopener noreferrer"
              className="gj-dl-item"
              onClick={() => setOpen(false)}
            >
              <span className={`gj-dl-ico is-${opt.kind}`} aria-hidden="true">
                {opt.kind === "play" ? (
                  <svg viewBox="0 0 24 24" width={16} height={16} fill="currentColor">
                    <path d="M5.2 3.4c-.3.2-.5.6-.5 1.1v15c0 .5.2.9.5 1.1l8.4-8.6L5.2 3.4Zm9.6 9.8-7.4 7.5 10-5.7-2.6-1.8Zm3.8-2.2-2.7 1.5 2.7 1.5 2.2-1.2c.5-.3.5-.9 0-1.2l-2.2-1.2ZM7.4 3.3l7.4 7.5 2.6-1.8-10-5.7Z" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" width={16} height={16} fill="currentColor">
                    <path d="M16.37 12.64c-.02-2.22 1.82-3.3 1.9-3.35-1.04-1.52-2.65-1.73-3.22-1.75-1.35-.14-2.66.81-3.35.81-.7 0-1.76-.8-2.9-.78-1.48.02-2.86.88-3.62 2.21-1.56 2.7-.4 6.69 1.1 8.87.75 1.08 1.63 2.28 2.78 2.24 1.12-.05 1.55-.72 2.9-.72 1.35 0 1.74.72 2.91.7 1.2-.02 1.96-1.09 2.68-2.18.87-1.25 1.22-2.48 1.23-2.55-.03-.02-2.39-.92-2.41-3.5ZM14.18 6.1c.61-.75 1.03-1.77.91-2.8-.89.04-1.99.6-2.63 1.34-.56.65-1.06 1.7-.93 2.7 1 .08 2.02-.5 2.65-1.24Z" />
                  </svg>
                )}
              </span>
              <span className="gj-dl-meta">
                <b>{opt.name}</b>
                <small>{opt.meta}</small>
              </span>
              <svg viewBox="0 0 16 16" width={12} height={12} fill="none" className="gj-dl-ext" aria-hidden="true">
                <path
                  d="M5 11L11 5M6.5 5H11v4.5"
                  stroke="currentColor"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          ))}
        </div>
      ) : null}
    </div>
  )
}

