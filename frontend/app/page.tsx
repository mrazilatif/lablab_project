import { HeroSection } from "@/components/hero-section"
import { MedicalChat } from "@/components/medical-chat"
import { MedicalDisclaimer } from "@/components/medical-disclaimer"
import { FeatureCards } from "@/components/feature-cards"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-card to-muted">
      <HeroSection />
      <FeatureCards />
      <MedicalChat />
      <MedicalDisclaimer />
    </main>
  )
}
