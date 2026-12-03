"use client"

import { useEffect, useState } from "react"
import { detectDeviceStore, GONGAJI_LINKS, type DeviceStoreTarget } from "@/infrastructure/config/gongajiConfig"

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

/** Direct download CTA that automatically routes to Google Play or App Store based on device OS. */
export function DownloadDropdown({
  variant = "pill",
  label = "Unduh Gongaji App",
  className = "",
  ariaLabel,
}: DownloadDropdownProps) {
  const [store, setStore] = useState<DeviceStoreTarget>({
    platform: "other",
    storeName: "Google Play",
    href: GONGAJI_LINKS.playStore,
  })

  useEffect(() => {
    setStore(detectDeviceStore())
  }, [])

  const triggerClass =
    variant === "icon"
      ? "gj-round gj-dl-icon-btn"
      : variant === "pill-white"
        ? "gj-btn gj-btn-w gj-dl-link"
        : variant === "chip"
          ? "gj-chipbtn gj-dl-link gj-dl-chip"
          : "gj-btn gj-dl-link"

  const resolvedAriaLabel =
    ariaLabel || (variant === "icon" ? `Unduh Gongaji App di ${store.storeName}` : undefined)

  return (
    <a
      href={store.href}
      target="_blank"
      rel="noopener noreferrer"
      className={triggerClass + (className ? " " + className : "")}
      aria-label={resolvedAriaLabel}
      title={`Unduh di ${store.storeName}`}
      onClick={(e) => {
        const live = detectDeviceStore()
        if (live.href !== store.href) {
          setStore(live)
          e.currentTarget.href = live.href
        }
      }}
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
        <span>{label}</span>
      )}
    </a>
  )
}
