import { DEVELOPER_INFO, PROJECTS } from '@/data/portfolioData';
import { 
  Sparkles, 
  Phone, 
  Mail, 
  MessageCircle, 
  MapPin, 
  ExternalLink, 
  ArrowUp, 
  RotateCcw,
  Heart
} from 'lucide-react';

interface FooterProps {
  onReplayIntro: () => void;
}

export function Footer({ onReplayIntro }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-site-footer" className="bg-[#050505] text-white border-t border-gray-900 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-gray-900 text-right">
          
          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/5 border border-[#D4AF37]/40 flex items-center justify-center">
                <span className="text-xl font-bold font-serif text-[#D4AF37]">ش</span>
              </div>
              <div>
                <h4 className="text-lg font-bold text-white">الشريف لتطوير الويب</h4>
                <p className="text-xs text-[#D4AF37] font-medium">الشريف | Alshareif</p>
              </div>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              استوديو تصميم وبرمجة مواقع ومتاجر إلكترونية فاخرة تجمع بين دقة التصميم وسرعة الأداء لتحقيق أعلى معدلات النمو لنشاطك التجاري.
            </p>

            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={onReplayIntro}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 text-xs font-semibold border border-gray-800 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>إعادة مشاهدة مقدمة الموقع</span>
              </button>
            </div>
          </div>

          {/* Col 2: Previous Projects Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h5 className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider font-mono">
              المشاريع السابقة المنفذة:
            </h5>
            <ul className="space-y-2 text-xs text-gray-400">
              {PROJECTS.map((p) => (
                <li key={p.id}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#D4AF37] flex items-center justify-between group transition-colors"
                  >
                    <span>{p.title}</span>
                    <ExternalLink className="w-3 h-3 text-gray-600 group-hover:text-[#D4AF37] transition-colors" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Sections Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h5 className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider font-mono">
              أقسام الموقع:
            </h5>
            <ul className="space-y-2 text-xs text-gray-400">
              <li><a href="#hero-section" className="hover:text-[#D4AF37] transition-colors">الرئيسية</a></li>
              <li><a href="#portfolio" className="hover:text-[#D4AF37] transition-colors">معرض الأعمال</a></li>
              <li><a href="#why-website" className="hover:text-[#D4AF37] transition-colors">فوائد الموقع لمتجرك</a></li>
              <li><a href="#about" className="hover:text-[#D4AF37] transition-colors">عن الشريف</a></li>
              <li><a href="#services" className="hover:text-[#D4AF37] transition-colors">الخدمات</a></li>
              <li><a href="#contact" className="hover:text-[#D4AF37] transition-colors">تواصل معي</a></li>
            </ul>
          </div>

          {/* Col 4: Contact & Locations */}
          <div className="lg:col-span-3 space-y-3">
            <h5 className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider font-mono">
              التواصل المباشر:
            </h5>
            
            <div className="space-y-2 text-xs text-gray-400">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                <a href={`tel:${DEVELOPER_INFO.phoneRaw}`} className="hover:text-white font-mono" dir="ltr">
                  {DEVELOPER_INFO.phone}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
                <a href={`mailto:${DEVELOPER_INFO.email}`} className="hover:text-white">
                  {DEVELOPER_INFO.email}
                </a>
              </div>

              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{DEVELOPER_INFO.location}</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={DEVELOPER_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-xs"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-white" />
                <span>محادثة واتساب سريعة</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 text-center sm:text-right">
          <div>
            جميع الحقوق محفوظة © {new Date().getFullYear()} • <strong>الشريف لتصميم وتطوير المواقع</strong>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white border border-gray-800 transition-colors flex items-center gap-1.5"
              title="العودة لأعلى الصفحة"
            >
              <ArrowUp className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>أعلى الصفحة</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
