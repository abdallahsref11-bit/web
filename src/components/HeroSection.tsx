import { useState } from "react";
import { PROJECTS, DEVELOPER_INFO } from "@/data/portfolioData";
import { Spotlight } from "@/components/ui/spotlight";
import { SpotlightHover } from "@/components/ui/spotlight-hover";
import { 
  ArrowLeft, 
  Layers, 
  CheckCircle2, 
  ExternalLink,
  MessageCircle,
  Sparkles,
  ShieldCheck,
  Zap,
  Globe2
} from "lucide-react";

export function HeroSection() {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const currentProject = PROJECTS[activeProjectIndex] || PROJECTS[0];

  return (
    <section 
      id="hero-section" 
      className="relative pt-28 pb-16 md:pt-36 md:pb-20 overflow-hidden"
    >
      {/* Background Decorative Ambient Circles */}
      <div className="absolute top-10 right-1/4 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-40 left-10 w-80 h-80 bg-gray-200/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Luxury Interactive Card Showcase */}
        <div className="relative rounded-3xl bg-[#0D0D0D] border border-[#D4AF37]/30 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)] overflow-hidden text-white">
          
          {/* Subtle Spotlight Light Accent */}
          <Spotlight
            className="-top-40 right-0 md:right-40 md:-top-20"
            fill="#D4AF37"
          />
          <SpotlightHover size={380} />

          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
            
            {/* Left Content (Text & Pitch) */}
            <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 relative z-10 flex flex-col justify-center text-right">
              
              {/* Luxury Eyebrow */}
              <div className="mb-4 flex items-center gap-2.5">
                <div className="w-8 h-[2px] bg-[#D4AF37]"></div>
                <span className="text-[#D4AF37] text-xs tracking-wider font-bold uppercase font-mono">
                  استوديو التطوير والتصميم الرقمي الاحترافي
                </span>
              </div>

              {/* Headline */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-[1.25] tracking-tight">
                الشريف <br />
                <span className="gold-gradient-text block mt-1.5 text-2xl sm:text-3xl lg:text-4xl">
                  نحول أفكار مشاريعك إلى منصات رقمية متكاملة وسريعة
                </span>
              </h1>

              {/* Sub-description */}
              <p className="mt-5 text-gray-300 text-sm sm:text-base leading-relaxed max-w-xl font-normal">
                تصميم وبرمجة مواقع ومتاجر وتطبيقات إلكترونية مخصصة 100% تجمع بين الأناقة والجاذبية، وسرعة الاستجابة، وتجربة المستخدم السلسة لزيادة مبيعاتك وبناء الثقة الفورية.
              </p>

              {/* Key Value Points */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6 pt-4 border-t border-white/10 text-xs sm:text-sm font-medium text-gray-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>سرعة تحميل عالية وأداء سلس</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>تصميم متجاوب بالكامل لكافة الأجهزة</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>ربط مباشر مع الواتساب ونماذج التواصل</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>رد فوري وإنجاز سريع للمشاريع</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 mt-8">
                <a
                  href="#portfolio"
                  id="hero-portfolio-cta"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#D4AF37] text-black font-extrabold text-xs sm:text-sm hover:bg-[#F3E5AB] shadow-lg hover:shadow-[#D4AF37]/30 transition-all duration-300 active:scale-95 group"
                >
                  <Layers className="w-4 h-4 text-black" />
                  <span>استعراض معرض الأعمال</span>
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                </a>

                <a
                  href={DEVELOPER_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="hero-whatsapp-cta"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-lg hover:shadow-emerald-600/30 transition-all duration-300 active:scale-95"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>طلب مشروع عبر WhatsApp</span>
                </a>
              </div>

              {/* Developer Trust Status */}
              <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-gray-400">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-gray-300">متاح الآن للبدء في مشاريع جديدة</span>
                </div>
                <span className="text-[#D4AF37] font-semibold font-mono">ماليزيا & الشرق الأوسط & عالمياً</span>
              </div>

            </div>

            {/* Right Luxury Interactive Project Showcase (Replaces Robot) */}
            <div className="lg:col-span-6 relative bg-[#070707] border-t lg:border-t-0 lg:border-r border-white/10 p-5 sm:p-8 flex flex-col justify-between">
              
              {/* Top Selector Tabs for Live Projects */}
              <div className="relative z-10 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                    <span className="text-xs font-bold text-gray-300">نماذج حية من مشاريع عبدالله الشريف</span>
                  </div>
                  <span className="text-[11px] text-[#D4AF37] font-mono font-semibold">اضغط لمعاينة المشروع</span>
                </div>

                {/* Project Switching Pills */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                  {PROJECTS.map((proj, idx) => (
                    <button
                      key={proj.id}
                      onClick={() => setActiveProjectIndex(idx)}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
                        activeProjectIndex === idx
                          ? 'bg-[#D4AF37] text-black shadow-md'
                          : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/5'
                      }`}
                    >
                      <span>{proj.title.split(' - ')[0]}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Browser Window Device Mockup */}
              <div className="relative mt-4 mb-2 rounded-2xl bg-[#141414] border border-[#D4AF37]/30 shadow-2xl overflow-hidden group">
                
                {/* Browser Top Navigation Bar */}
                <div className="px-4 py-2.5 bg-[#1F1F1F] border-b border-white/10 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                  </div>

                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#0A0A0A] text-gray-400 text-[11px] font-mono max-w-[220px] truncate border border-white/5">
                    <Globe2 className="w-3 h-3 text-[#D4AF37] shrink-0" />
                    <span className="truncate">{currentProject.url.replace('https://', '')}</span>
                  </div>

                  <a
                    href={currentProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1 rounded-md text-gray-400 hover:text-[#D4AF37] transition-colors"
                    title="زيارة الموقع الحي"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Project Image & Live Showcase */}
                <div className="relative aspect-[16/10] overflow-hidden bg-black">
                  <img
                    src={currentProject.image}
                    alt={currentProject.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Dark Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-80" />

                  {/* Project Bottom Info Overlay inside Mockup */}
                  <div className="absolute bottom-3 left-3 right-3 text-right">
                    <div className="text-[11px] text-[#D4AF37] font-bold">{currentProject.category}</div>
                    <h3 className="text-sm sm:text-base font-extrabold text-white">{currentProject.title}</h3>
                  </div>
                </div>

                {/* Live Visit Bar */}
                <div className="p-3 bg-[#141414] border-t border-white/10 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {currentProject.techStack.slice(0, 3).map((tech, i) => (
                      <span key={i} className="px-2 py-0.5 rounded-full bg-white/5 text-[10px] text-gray-300 font-mono border border-white/5">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={currentProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#D4AF37] hover:underline"
                  >
                    <span>فتح الموقع المباشر</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

              </div>

              {/* Bottom Guarantee Banner */}
              <div className="pt-2 flex items-center justify-between text-[11px] text-gray-400 font-mono">
                <span className="flex items-center gap-1 text-emerald-400">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>برمجة نظيفة وموثقة</span>
                </span>
                <span>استضافة سريعة + شهادة SSL مجاناً</span>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

