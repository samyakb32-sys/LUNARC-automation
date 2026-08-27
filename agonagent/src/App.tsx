import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StatsBar from './components/StatsBar'
import Features from './components/Features'
import DemoStore from './components/DemoStore'
import HowItWorks from './components/HowItWorks'
import Testimonials from './components/Testimonials'
import Pricing from './components/Pricing'
import CTA from './components/CTA'
import Footer from './components/Footer'
import ChatWidget from './components/chatbot/ChatWidget'

function App() {
  return (
    <div className="min-h-screen bg-[#f5f4ef] font-sans">
      <Navbar />
      <Hero />
      <StatsBar />
      <Features />
      <DemoStore />
      <HowItWorks />
      <Testimonials />
      <Pricing />
      <CTA />
      <Footer />
      <ChatWidget />
    </div>
  )
}

export default App
