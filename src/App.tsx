import { useState } from 'react';
import { IntroSplash } from '@/components/IntroSplash';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { PortfolioSection } from '@/components/PortfolioSection';
import { WhyWebsiteSection } from '@/components/WhyWebsiteSection';
import { AboutSection } from '@/components/AboutSection';
import { ServicesSection } from '@/components/ServicesSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { DEVELOPER_INFO } from '@/data/portfolioData';
import { MessageCircle, Phone } from 'lucide-react';

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(true);

  return (
    <div className="min-h-screen bg-[#080808] text-gray-100 relative selection:bg-[#D4AF37]/30 selection:text-[#FFF0C2] font-sans">
      
      {/* Intro Animated Splash Screen */}
      {showIntro && (
        <IntroSplash onComplete={() => setShowIntro(false)} />
      )}

      {/* Main Sticky Header */}
      <Navbar onReplayIntro={() => setShowIntro(true)} />

      {/* Page Sections */}
      <main className="space-y-0">
        {/* 1. Hero with Live Interactive Project Showcase */}
        <HeroSection />

        {/* 2. Portfolio Projects (Bwabtk MLS, Al-Masa, Sebhatk, Gamelan Malaysia) */}
        <PortfolioSection />

        {/* 3. Why Your Business Needs a Website */}
        <WhyWebsiteSection />

        {/* 4. About Abdullah Alshareif */}
        <AboutSection />

        {/* 5. Services & Solutions */}
        <ServicesSection />

        {/* 6. Fast Contact & Location Form */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onReplayIntro={() => setShowIntro(true)} />

      {/* Persistent Floating Quick WhatsApp Bubble */}
      <aside aria-label="أزرار التواصل السريع" className="fixed bottom-6 left-6 z-30 flex flex-col gap-2.5">
        <a
          id="floating-whatsapp-btn"
          href={DEVELOPER_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="محادثة واتساب مباشرة"
          className="w-12 h-12 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-2xl hover:shadow-emerald-600/40 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 group border border-white/20"
        >
          <MessageCircle className="w-6 h-6 fill-white" />
        </a>

        <a
          id="floating-phone-btn"
          href={`tel:${DEVELOPER_INFO.phoneRaw}`}
          title={`اتصال: ${DEVELOPER_INFO.phone}`}
          className="w-12 h-12 rounded-full bg-[#1A1A1A] hover:bg-black text-white shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 sm:hidden border border-[#D4AF37]/30"
        >
          <Phone className="w-5 h-5 text-[#D4AF37]" />
        </a>
      </aside>

    </div>
  );
}
