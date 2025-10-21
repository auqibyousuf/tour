import { HeroSection } from '@/components/organisms/HeroSection'
import { FeaturesSection } from '@/components/organisms/FeaturesSection'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content" className="min-h-screen" role="main" aria-label="Main content">
        <HeroSection />
        <FeaturesSection />
      </main>
      <Footer />
    </>
  )
}
