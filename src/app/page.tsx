import Navbar from '@/components/layout/Navbar';
import HeroSection from '@/components/hero/HeroSection';
import FeaturesSection from '@/components/hero/FeaturesSection';
import StatsSection from '@/components/hero/StatsSection';
import CTASection from '@/components/hero/CTASection';
import Footer from '@/components/layout/Footer';

export default function HomePage() {
  return (
    <main className="relative overflow-hidden">
      {/* Background grid */}
      <div className="fixed inset-0 bg-grid opacity-30 pointer-events-none" />
      
      {/* Ambient orbs */}
      <div className="fixed top-20 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none animate-float" />
      <div className="fixed bottom-20 right-1/4 w-80 h-80 bg-brand-500/10 rounded-full blur-3xl pointer-events-none animate-float" style={{ animationDelay: '3s' }} />

      <Navbar />
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <CTASection />
      <Footer />
    </main>
  );
}
