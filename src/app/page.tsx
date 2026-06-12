import { Header } from '../components/Header'
import { HeroSection } from '../components/HeroSection'
import { FeaturesSection } from '../components/FeaturesSection'
import { GetInTouchSection } from '../components/GetInTouchSection'
import { Footer } from '../components/Footer'
import { DisclaimerBanner } from '../components/DisclaimerBanner'

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <FeaturesSection />
      <GetInTouchSection />
      <Footer />
      <DisclaimerBanner />
    </main>
  )
}



