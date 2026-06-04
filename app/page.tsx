import { HeroSection } from "@/components/home/hero-section"
import { ServicesSection } from "@/components/home/services-section"
import { TestimonialsSection } from "@/components/home/testimonials-section"
import { CaseStudiesSection } from "@/components/home/case-studies-section"
import { PricingSection } from "@/components/home/pricing-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <TestimonialsSection />
      <CaseStudiesSection />
      <PricingSection />
    </>
  )
}
