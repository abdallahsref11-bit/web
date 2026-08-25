import { useState, useEffect } from 'react';
import { DEVELOPER_INFO } from '@/data/portfolioData';
import { Button } from '@/components/ui/button';
import { 
  Sparkles, 
  Menu, 
  X, 
  Phone, 
  MessageCircle, 
  Layers, 
  User, 
  TrendingUp, 
  Mail,
  RotateCcw
} from 'lucide-react';

interface NavbarProps {
  onReplayIntro: () => void;
}

export function Navbar({ onReplayIntro }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#portfolio', label: 'معرض الأعمال', icon: Layers },
    { href: '#why-website', label: 'فوائد الموقع لمتجرك', icon: TrendingUp },
    { href: '#about', label: 'عن الشريف', icon: User },
    { href: '#services', label: 'الخدمات', icon: Sparkles },
    { href: '#contact', label: 'تواصل معي', icon: Mail },
  ];

  return (
    <header
      id="main-navigation-header"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/10 shadow-2xl py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Brand */}
          <a
            href="#"
            id="brand-logo-link"
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-full bg-[#141414] flex items-center justify-center shadow-lg group-hover:scale-105 transition-all border border-[#D4AF37]/50 text-white font-bold text-lg">
              <span className="text-[#D4AF37] font-serif">ش</span>
            </div>
            <div className="flex flex-col text-right">
              <span className="text-base font-bold text-white tracking-tight flex items-center gap-1.5">
                الشريف <span className="text-[#D4AF37] font-medium text-[11px] px-2 py-0.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30">لتطوير المواقع</span>
              </span>
              <span className="text-[11px] text-gray-400 font-medium">
                عبدالله الشريف | Abdallah Alshareif
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#141414]/90 p-1.5 rounded-full border border-white/10 backdrop-blur-sm shadow-lg">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  id={`nav-link-${link.href.replace('#', '')}`}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold text-gray-300 hover:text-[#D4AF37] hover:bg-white/5 transition-all"
                >
                  <Icon className="w-3.5 h-3.5 text-gray-400" />
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Replay Intro Button */}
            <button
              id="replay-intro-button"
              onClick={onReplayIntro}
              title="إعادة مشاهدة المقدمة"
              className="p-2.5 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-all text-xs flex items-center gap-1 border border-white/5"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#D4AF37]" />
            </button>

            {/* Direct WhatsApp Callout */}
            <a
              id="header-whatsapp-cta"
              href={DEVELOPER_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-lg hover:shadow-emerald-600/30 transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white" />
              <span>واتساب مباشر</span>
            </a>

            {/* Call Phone CTA */}
            <a
              id="header-phone-cta"
              href={`tel:${DEVELOPER_INFO.phoneRaw}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-white text-xs font-bold shadow-xs hover:shadow-md transition-all border border-[#D4AF37]/30"
            >
              <Phone className="w-3 h-3 text-[#D4AF37]" />
              <span dir="ltr">{DEVELOPER_INFO.phone}</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={DEVELOPER_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-emerald-600 text-white"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
            </a>
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-full text-white hover:bg-white/10 border border-white/10"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-[#0F0F0F] border-b border-white/10 px-6 py-5 shadow-2xl transition-all text-right"
        >
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold text-gray-200 hover:bg-white/5 hover:text-[#D4AF37] transition-colors"
                >
                  <Icon className="w-4 h-4 text-[#D4AF37]" />
                  <span>{link.label}</span>
                </a>
              );
            })}

            <div className="pt-3 mt-2 border-t border-white/10 flex flex-col gap-2">
              <a
                href={DEVELOPER_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-emerald-600 text-white text-sm font-bold shadow-xs"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>محادثة واتساب سريعة</span>
              </a>

              <a
                href={`tel:${DEVELOPER_INFO.phoneRaw}`}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-white/5 text-white text-sm font-bold shadow-xs border border-[#D4AF37]/30"
              >
                <Phone className="w-4 h-4 text-[#D4AF37]" />
                <span>اتصال: {DEVELOPER_INFO.phone}</span>
              </a>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onReplayIntro();
                }}
                className="w-full flex items-center justify-center gap-2 py-2 rounded-full text-gray-400 text-xs font-semibold hover:bg-white/5"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>إعادة مشاهدة مقدمة الموقع</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
