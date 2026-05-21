import Hero from '/src/components/sections/Hero.jsx';
import Navbar from '/src/components/layout/Navbar.jsx';
import StatsBar from '/src/components/sections/StatsBar.jsx';
import Features from '/src/components/sections/Features.jsx';
import HowItWorks from '/src/components/sections/HowItWorks.jsx';
import Testimonials from '/src/components/sections/Testimonials.jsx';
import Pricing from '/src/components/sections/Pricing.jsx';
import CtaBanner from '/src/components/sections/CtaBanner.jsx';
import Footer from '/src/components/layout/Footer.jsx';

export default function App() {
  return (
    <main className="w-dvw h-dvh pt-20 bg-zinc-950 overflow-y-scroll scrollbar-none">
      <Navbar />
      <Hero />
      <StatsBar />
      <Features />
      <HowItWorks />
      <Testimonials />
      <Pricing />
      <CtaBanner />
      <Footer />
    </main>
  )
}
