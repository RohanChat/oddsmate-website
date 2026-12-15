import { BackgroundEffects } from "@/components/background-effects"
import { FeaturesSection } from "@/components/features-section"
import { FloatingNav } from "@/components/floating-nav"
import { HeroSection } from "@/components/hero-section"
import { HomeCloser, HowItWorks } from "@/components/home-sections"
import { ScrollHero } from "@/components/scroll-hero"
import { SiteFooter } from "@/components/site-footer"
import { GetStartedPopup } from "@/components/get-started-popup"
import { GetStartedSection } from "@/components/get-started-section"

export default function Page() {
  return (
    <>
      <BackgroundEffects />
      <FloatingNav />

      <div className="relative z-[1] mx-auto w-full max-w-[1200px] px-10 max-md:px-5">
        <HeroSection />
        <HowItWorks />
      </div>

      <ScrollHero />

      <div className="relative z-[1] mx-auto w-full max-w-[1200px] px-10 max-md:px-5">
        <FeaturesSection />
        <HomeCloser />
        <GetStartedSection />
        <SiteFooter />
      </div>

      <GetStartedPopup />
    </>
  )
}
