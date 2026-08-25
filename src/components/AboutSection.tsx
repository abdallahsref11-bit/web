import { DEVELOPER_INFO } from '@/data/portfolioData';
import { Card, CardContent } from '@/components/ui/card';
import { 
  User, 
  Code, 
  Palette, 
  Zap, 
  MapPin, 
  Phone, 
  Mail, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles,
  MessageCircle,
  ExternalLink,
  Layers,
  Search,
  ShoppingBag
} from 'lucide-react';

export function AboutSection() {
  const skillCategories = [
    { 
      title: 'تصميم الواجهات (UI/UX Design)', 
      icon: Palette,
      desc: 'تصميم واجهات عصرية ومتناسقة تركز على راحة الزائر وسهولة التنقل.' 
    },
    { 
      title: 'تطوير الواجهات والويب (Frontend)', 
      icon: Code,
      desc: 'بناء الواجهات باستخدام React و TypeScript و Tailwind CSS مع كود نظيف وسريع.' 
    },
    { 
      title: 'سرعة الرد والتنفيذ الفوري (Fast Delivery)', 
      icon: Zap,
      desc: 'استجابة فورية للرسائل والاستفسارات وإنجاز المشاريع في أوقات قياسية دون تأخير.' 
    },
    { 
      title: 'القوائم الذكية والمتاجر الإلكترونية', 
      icon: ShoppingBag,
      desc: 'تطوير مسارات طلب مباشرة عبر الواتساب وبوابات الدفع الإلكتروني.' 
    },
  ];

  const workEthics = [
    'رد فوري وسريع على الواتساب والمكالمات طوال اليوم',
    'تنفيذ وتسليم المشاريع في أوقات قياسية ومحددة بدقة',
    'إجراء التعديلات والتحسينات المطلوبة بشكل مباشر وسريع',
    'كود برمجي نظيف وخفيف مبني خصيصاً لمشروعك',
    'تصميم متجاوب بالكامل مع كافة الشاشات والهواتف الذكية'
  ];

  return (
    <section id="about" className="py-16 md:py-24 bg-[#080808] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Developer Profile Card */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="relative rounded-3xl bg-[#121212] border border-white/10 shadow-2xl overflow-hidden p-6 sm:p-8 text-right">
              
              {/* Top Accent Gold Line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#D4AF37]" />
              
              {/* Profile Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="relative">
                  <div className="w-20 h-20 rounded-2xl bg-black border-2 border-[#D4AF37]/50 flex items-center justify-center shadow-lg">
                    <span className="text-3xl font-black text-[#D4AF37] font-serif">ع</span>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-emerald-500 border-2 border-[#121212] flex items-center justify-center">
                    <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="text-2xl font-black text-white">
                    {DEVELOPER_INFO.name}
                  </h3>
                  <p className="text-xs font-bold text-[#D4AF37] font-mono">
                    {DEVELOPER_INFO.nameEn}
                  </p>
                  <span className="inline-block px-3 py-1 rounded-full bg-white/5 text-gray-300 text-[11px] font-semibold border border-white/5 font-mono">
                    {DEVELOPER_INFO.title}
                  </span>
                </div>
              </div>

              {/* Developer Location & Contact Quick Pills */}
              <div className="space-y-2.5 py-4 border-y border-white/10 text-xs text-gray-300">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>{DEVELOPER_INFO.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                  <a href={`tel:${DEVELOPER_INFO.phoneRaw}`} className="font-bold text-white hover:text-[#D4AF37]" dir="ltr">
                    {DEVELOPER_INFO.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <a href={`mailto:${DEVELOPER_INFO.email}`} className="font-medium hover:underline text-gray-300">
                    {DEVELOPER_INFO.email}
                  </a>
                </div>
              </div>

              {/* Direct Quick Buttons */}
              <div className="grid grid-cols-2 gap-2.5 mt-6">
                <a
                  href={DEVELOPER_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-lg transition-all"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-white" />
                  <span>محادثة واتساب</span>
                </a>
                <a
                  href="#contact"
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[#D4AF37] hover:bg-[#F3E5AB] text-black text-xs font-extrabold shadow-md transition-all"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>إرسال استفسار</span>
                </a>
              </div>

            </div>

            {/* Core Commitments Box */}
            <div className="p-5 rounded-3xl bg-[#121212] border border-white/10 shadow-lg text-right space-y-2 text-xs text-gray-300">
              <div className="flex items-center gap-2 text-[#D4AF37] font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>نهج العمل والالتزام</span>
              </div>
              <p className="text-gray-400 leading-relaxed font-normal">
                التركيز على بناء مواقع حقيقية قابلة للاستخدام السريع، مع الاهتمام بمتطلبات العميل وتنفيذ العمل بأعلى درجات الدقة دون تعقيد أو تكاليف غير مبررة.
              </p>
            </div>

          </div>

          {/* Right Column: Bio & Core Strengths */}
          <div className="lg:col-span-7 space-y-6 text-right">
            
            <div className="flex items-center gap-2">
              <div className="w-8 h-[1.5px] bg-[#D4AF37]"></div>
              <span className="text-[#D4AF37] text-xs uppercase tracking-wider font-bold font-mono">نبذة عن المطور</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              تطوير وتصميم مواقع ويب عصرية وسريعة
            </h2>

            <p className="text-base text-gray-300 leading-relaxed font-normal">
              {DEVELOPER_INFO.bio}
            </p>

            {/* Skills Cards Grid */}
            <div className="space-y-3 pt-2">
              <h4 className="text-sm font-bold text-white">
                مجالات العمل والمهارات التقنية:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {skillCategories.map((skill, idx) => {
                  const Icon = skill.icon;
                  return (
                    <div key={idx} className="bg-[#121212] p-4 rounded-2xl border border-white/10 shadow-md space-y-1.5 text-right">
                      <div className="flex items-center gap-2 text-white font-bold text-xs">
                        <Icon className="w-4 h-4 text-[#D4AF37]" />
                        <span>{skill.title}</span>
                      </div>
                      <p className="text-[11px] text-gray-400 leading-relaxed font-normal">
                        {skill.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Work Ethics Checklist */}
            <div className="pt-4 border-t border-white/10">
              <h4 className="text-sm font-bold text-white mb-3">
                ما الذي يميز العمل معي؟
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {workEthics.map((ethic, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{ethic}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

