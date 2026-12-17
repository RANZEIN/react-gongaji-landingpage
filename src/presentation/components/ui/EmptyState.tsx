"use client"

import type { ReactNode } from "react"
import { DonasiQuLogoIcon } from "@/presentation/components/ui/BrandLogo"

export type EmptyIconKind = "heart" | "video" | "layers" | "donasiqu"
export type EmptyTone = "surface" | "dark"

export function Empty({
  tone = "surface",
  compact = false,
  className = "",
  children,
}: {
  tone?: EmptyTone
  compact?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <div
      role="status"
      className={
        "gj-es" +
        (tone === "dark" ? " is-dark" : "") +
        (compact ? " is-compact" : "") +
        (className ? " " + className : "")
      }
    >
      {children}
    </div>
  )
}

function StackIcon({ icon }: { icon: EmptyIconKind }) {
  if (icon === "donasiqu") {
    return <DonasiQuLogoIcon size={18} />
  }
  if (icon === "video") {
    return (
      <svg viewBox="0 0 24 24" width={16} height={16} fill="none" aria-hidden="true">
        <path d="M8 6.5l9.5 5.5L8 17.5V6.5Z" fill="currentColor" />
      </svg>
    )
  }
  if (icon === "layers") {
    return (
      <svg viewBox="0 0 24 24" width={16} height={16} fill="none" aria-hidden="true">
        <path
          d="M12 4L3 8.5 12 13l9-4.5L12 4ZM3 12.5L12 17l9-4.5M3 16.5L12 21l9-4.5"
          stroke="currentColor"
          strokeWidth={1.7}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" width={16} height={16} fill="none" aria-hidden="true">
      <path
        d="M12 20.5s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10.5c0 5.6-7 10-7 10Z"
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function EmptyMediaStack({
  icon = "heart",
  tone = "surface",
  compact = false,
  tagText = "Segera Hadir",
}: {
  icon?: EmptyIconKind
  tone?: EmptyTone
  compact?: boolean
  tagText?: string
}) {
  return (
    <div
      className={"gj-es-stack" + (tone === "dark" ? " is-dark" : "") + (compact ? " is-compact" : "")}
      aria-hidden="true"
    >
      <div className="gj-es-layer gj-es-back-l" />
      <div className="gj-es-layer gj-es-back-r" />
      <div className="gj-es-layer gj-es-front">
        <div className="gj-es-top">
          <span className="gj-es-ico">
            <StackIcon icon={icon} />
          </span>
          <span className="gj-es-badge">{tagText}</span>
        </div>
        <div className="gj-es-skel">
          <i className="w75" />
          <i className="w50" />
        </div>
        <div className="gj-es-track">
          <i />
        </div>
      </div>
    </div>
  )
}

export interface StackedEmptyStateProps {
  badge?: string
  title: string
  description?: string
  topics?: readonly string[]
  icon?: EmptyIconKind
  tone?: EmptyTone
  compact?: boolean
  stackTag?: string
  className?: string
  action?: ReactNode
}

export function StackedEmptyState({
  badge = "Segera Hadir",
  title,
  description,
  topics,
  icon = "heart",
  tone = "surface",
  compact = false,
  stackTag = "Segera Hadir",
  className = "",
  action,
}: StackedEmptyStateProps) {
  return (
    <Empty tone={tone} compact={compact} className={className}>
      <EmptyMediaStack icon={icon} tone={tone} compact={compact} tagText={stackTag} />
      {badge ? <span className="gj-es-pill">{badge}</span> : null}
      <h4 className="gj-es-title">{title}</h4>
      {description ? <p className="gj-es-desc">{description}</p> : null}
      {topics && topics.length > 0 ? (
        <div className="gj-es-topics" aria-hidden="true">
          {topics.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      ) : null}
      {action ? <div className="gj-es-act">{action}</div> : null}
    </Empty>
  )
}

