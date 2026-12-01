export type DonasiQuCampaign = {
  readonly id: string
  readonly category: string
  readonly campaigner: string
  readonly title: string
  readonly raisedText: string
  readonly targetText: string
  readonly pct: number
  readonly donors: number
  readonly daysLeft: string
  readonly image: string
  readonly isIcon?: boolean
}

export type NavItem = {
  readonly label: string
  readonly href: string
  readonly live?: boolean
}

export type DownloadPlatformOption = {
  readonly id: string
  readonly name: string
  readonly meta: string
  readonly href: string
  readonly kind: "play" | "apple"
}

export type GatewaySlide = {
  readonly path: string | null
  readonly video: string | null
  readonly alt: string
  readonly badge: string
  readonly caption: string
}

export type BallIconItem =
  | { readonly kind: "mark"; readonly label: string }
  | { readonly kind: "img"; readonly path: string; readonly label: string }

export type WallPortraitAsset = {
  readonly path: string
  readonly bg: string
}

