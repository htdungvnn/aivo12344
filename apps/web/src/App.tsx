import { Header } from './landing/Header'
import { Hero } from './landing/Hero'
import { Features, HowItWorks } from './landing/Features'
import { AiCoachShowcase, NutritionShowcase } from './landing/Showcases'
import { DailyPlanner, HealthDashboard } from './landing/Dashboard'
import { Faq, FinalCta, Footer, Privacy } from './landing/Closing'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <AiCoachShowcase />
        <NutritionShowcase />
        <HealthDashboard />
        <DailyPlanner />
        <Privacy />
        <FinalCta />
        <Faq />
      </main>
      <Footer />
    </>
  )
}

export default App
