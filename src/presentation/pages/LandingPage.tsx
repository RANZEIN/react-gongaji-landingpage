"use client"

import { useState, type CSSProperties } from "react"
import { useLandingEngine } from "@/application/hooks/useLandingEngine"
import type { ApiArticle } from "@/domain/entities/article"
import type { DonasiQuCampaign } from "@/domain/entities/ecosystem"
import { buildAssetResolver, GONGAJI_LINKS } from "@/infrastructure/config/gongajiConfig"
import { DONASIQU_CAMPAIGNS } from "@/infrastructure/content/landingContent"
import { DonasiQuSection } from "@/presentation/components/landing/DonasiQuSection"
import { DownloadSplitSection } from "@/presentation/components/landing/DownloadSplitSection"
import { EcosystemBentoSection } from "@/presentation/components/landing/EcosystemBentoSection"
import { FaqSection } from "@/presentation/components/landing/FaqSection"
import { FeatureBandsSection } from "@/presentation/components/landing/FeatureBandsSection"
import { FeaturedArticlesSection } from "@/presentation/components/landing/FeaturedArticlesSection"
import { GatewayBannerSection } from "@/presentation/components/landing/GatewayBannerSection"
import { HeroShowcaseSection } from "@/presentation/components/landing/HeroShowcaseSection"
import { InteractiveHoopSection } from "@/presentation/components/landing/InteractiveHoopSection"
import { PhilosophySection } from "@/presentation/components/landing/PhilosophySection"
import { QursusPricingSection } from "@/presentation/components/landing/QursusPricingSection"
import { QursusSection } from "@/presentation/components/landing/QursusSection"
import { TrustMarqueeSection } from "@/presentation/components/landing/TrustMarqueeSection"
import { Footer } from "@/presentation/components/layout/Footer"
import { Navbar } from "@/presentation/components/layout/Navbar"

const SHOW_GATEWAY_BANNER = false
const SHOW_DONASIQU_SECTION = false

export interface LandingPageProps {
  height?: string
  email?: string
  assetBase?: string
  campaigns?: readonly DonasiQuCampaign[]
  articles?: readonly ApiArticle[]
  dark?: boolean
  onDarkChange?: (dark: boolean) => void
  onNavigate?: (to: string) => void
  className?: string
  style?: CSSProperties
}

export function LandingPage({
  height = "100svh",
  email = GONGAJI_LINKS.email,
  assetBase = "/assets/",
  campaigns = DONASIQU_CAMPAIGNS,
  articles,
  dark: controlledDark,
  onDarkChange,
  onNavigate,
  className,
  style,
}: LandingPageProps) {
  const asset = buildAssetResolver(assetBase)
  const { refs, subscribeGateSlide, subscribeHoopScore, scrollToGateSlide } = useLandingEngine()

  const [innerDark, setInnerDark] = useState(false)
  const dark = controlledDark ?? innerDark
  const toggleDark = () => {
    const next = !dark
    setInnerDark(next)
    onDarkChange?.(next)
  }

  return (
    <div
      ref={refs.rootRef}
      className={"gj-root" + (dark ? " gj-dark" : "") + (className ? " " + className : "")}
      style={style}
    >
      <Navbar variant="landing" navRef={refs.navRef} dark={dark} onToggleDark={toggleDark} onNavigate={onNavigate} />

      <HeroShowcaseSection
        height={height}
        asset={asset}
        s1Ref={refs.s1}
        pin1Ref={refs.pin1}
        heroTextRef={refs.heroText}
        showTextRef={refs.showText}
        deckRefs={refs.deck}
      />

      {SHOW_GATEWAY_BANNER ? (
        <GatewayBannerSection
          height={height}
          asset={asset}
          gateRef={refs.gate}
          gatePinRef={refs.gatePin}
          gateTrackRef={refs.gateTrack}
          subscribeSlide={subscribeGateSlide}
          onSelectSlide={scrollToGateSlide}
        />
      ) : null}

      <TrustMarqueeSection asset={asset} />

      <PhilosophySection
        height={height}
        asset={asset}
        s2Ref={refs.s2}
        pin2Ref={refs.pin2}
        whetherRef={refs.whether}
        visionRef={refs.vision}
        folderRef={refs.folder}
        deck2Refs={refs.deck2}
      />

      <FeatureBandsSection asset={asset} bandsRef={refs.bands} bandARef={refs.bandA} bandBRef={refs.bandB} />

      <EcosystemBentoSection asset={asset} />

      <QursusSection
        height={height}
        asset={asset}
        s3Ref={refs.s3}
        pin3Ref={refs.pin3}
        appRowRef={refs.appRow}
        bannerRef={refs.banner}
        wallRefs={refs.wall}
      />

      <QursusPricingSection onNavigate={onNavigate} />

      {SHOW_DONASIQU_SECTION ? <DonasiQuSection asset={asset} campaigns={campaigns} /> : null}

      <FeaturedArticlesSection asset={asset} articles={articles} onNavigate={onNavigate} />

      <FaqSection />

      <InteractiveHoopSection
        asset={asset}
        limeRef={refs.limeRef}
        limeTrackRef={refs.limeTrack}
        pileRef={refs.pile}
        ballsRef={refs.balls}
        subscribeHoopScore={subscribeHoopScore}
      />

      <DownloadSplitSection asset={asset} />

      <Footer variant="landing" email={email} onNavigate={onNavigate} />
    </div>
  )
}

