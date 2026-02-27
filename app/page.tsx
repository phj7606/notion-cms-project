// 랜딩 페이지 — Server Component 유지 (SEO 최적화)
// 모든 섹션 컴포넌트를 순서대로 조합
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { HeroSection } from "@/components/templates/landing/hero-section"
import { FeatureSection } from "@/components/templates/landing/feature-section"
import { PricingSection } from "@/components/templates/landing/pricing-section"
import { TestimonialSection } from "@/components/templates/landing/testimonial-section"
import { CtaSection } from "@/components/templates/landing/cta-section"

export default function HomePage() {
  return (
    // min-h-screen + flex-col: 콘텐츠가 적어도 Footer가 하단에 위치하도록 보장
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* 섹션 순서: Hero → Feature → Pricing → Testimonial → CTA
            사용자의 관심 → 이해 → 결정 흐름을 따르는 전환 최적화 구조 */}
        <HeroSection />
        <FeatureSection />
        <PricingSection />
        <TestimonialSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  )
}
