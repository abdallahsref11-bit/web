import { useState } from 'react';
import { BENEFITS } from '@/data/portfolioData';
import { Card, CardContent } from '@/components/ui/card';
import { 
  ShieldCheck, 
  Clock, 
  Zap, 
  Coins, 
  Sparkles, 
  BarChart3, 
  Check, 
  X, 
  ArrowLeft,
  Store,
  Globe,
  TrendingUp,
  Percent,
  ExternalLink
} from 'lucide-react';

const iconMap: Record<string, any> = {
  ShieldCheck,
  Clock,
  Zap,
  Coins,
  Sparkles,
  BarChart3
};

export function WhyWebsiteSection() {
  const [activeTab, setActiveTab] = useState<'benefits' | 'comparison'>('benefits');

  return (
    <section 
      id="why-website" 
      className="py-16 md:py-24 bg-[#0A0A0A] border-y border-white/10 relative overflow-hidden"
    >
      {/* Background Decor */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-[#D4AF37]/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="mb-3 flex items-center justify-center gap-2">
            <div className="w-8 h-[1.5px] bg-[#D4AF37]"></div>
            <span className="text-[#D4AF37] text-xs uppercase tracking-wider font-bold font-mono">لماذا يحتاج نشاطك موقعاً احترافياً؟</span>
            <div className="w-8 h-[1.5px] bg-[#D4AF37]"></div>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            فوائد امتلاك موقع إلكتروني لمتجرك ومطعمك ونشاطك
          </h2>
          <p className="mt-3 text-gray-400 text-sm sm:text-base leading-relaxed">
            الموقع الإلكتروني ليس مجرد واجهة تجميلية؛ إنه استثمار مباشر يضاعف أرباحك، يقلل تكاليفك التشغيلية، ويحميك من عمولات المنصات الوسيطة.
          </p>

          {/* View Mode Toggle */}
          <div className="inline-flex items-center p-1.5 bg-[#141414] rounded-full border border-white/10 shadow-lg mt-6">
            <button
              onClick={() => setActiveTab('benefits')}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'benefits'
                  ? 'bg-[#D4AF37] text-black shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              الفوائد الـ 6 الكبرى لمتجرك
            </button>
            <button
              onClick={() => setActiveTab('comparison')}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'comparison'
                  ? 'bg-[#D4AF37] text-black shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              مقارنة: مع موقع vs بدون موقع
            </button>
          </div>
        </div>

        {/* Tab 1: 6 Core Benefits */}
        {activeTab === 'benefits' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {BENEFITS.map((benefit) => {
              const Icon = iconMap[benefit.icon] || Sparkles;
              return (
                <Card 
                  key={benefit.id} 
                  id={`benefit-card-${benefit.id}`}
                  className="bg-[#121212] border-white/10 hover:border-[#D4AF37]/50 hover:shadow-2xl hover:shadow-[#D4AF37]/10 transition-all duration-300 rounded-3xl group"
                >
                  <CardContent className="p-6 text-right">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#D4AF37] group-hover:scale-105 group-hover:bg-[#D4AF37] group-hover:text-black transition-all duration-300">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="px-3 py-1 rounded-full bg-white/5 text-[#D4AF37] text-xs font-semibold border border-white/5 font-mono">
                        {benefit.impactLabel}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                      {benefit.title}
                    </h3>
                    
                    <p className="mt-2 text-xs sm:text-sm text-gray-400 leading-relaxed font-normal">
                      {benefit.fullDesc}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {/* Tab 2: Direct Comparison Grid */}
        {activeTab === 'comparison' && (
          <div className="max-w-4xl mx-auto rounded-3xl bg-[#121212] border border-white/10 shadow-2xl overflow-hidden">
            
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-white/10">
              
              {/* Without Website */}
              <div className="p-6 sm:p-8 bg-red-950/10 text-right">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center">
                    <Store className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white">الاعتماد فقط على السوشيال ومحل تقليدي</h4>
                    <span className="text-xs text-rose-400 font-semibold">محدودية وفرص مبيعات ضائعة</span>
                  </div>
                </div>

                <ul className="space-y-4 text-xs sm:text-sm text-gray-300">
                  <li className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
                      <X className="w-3.5 h-3.5" />
                    </div>
                    <span><strong className="text-white">عمولات باهظة:</strong> دفع 20% إلى 30% لتطبيقات التوصيل والمنصات الوسيطة على كل طلب.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
                      <X className="w-3.5 h-3.5" />
                    </div>
                    <span><strong className="text-white">ساعات عمل محدودة:</strong> تتوقف مبيعاتك فور إغلاق المحل أو انشغال فريق الرد على الرسائل.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
                      <X className="w-3.5 h-3.5" />
                    </div>
                    <span><strong className="text-white">خوارزميات متقلبة:</strong> انخفاض وصول المنشورات تلقائياً دون إعلانات مدفوعة مستمرة.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center shrink-0 mt-0.5">
                      <X className="w-3.5 h-3.5" />
                    </div>
                    <span><strong className="text-white">فقدان بيانات العملاء:</strong> عدم امتلاك قاعدة بيانات العملاء لإعادة الاستهداف المجاني.</span>
                  </li>
                </ul>
              </div>

              {/* With Professional Website */}
              <div className="p-6 sm:p-8 bg-[#D4AF37]/5 text-right border-t md:border-t-0 md:border-r border-white/10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white">امتلاك موقع رسمي مع الشريف</h4>
                    <span className="text-xs text-emerald-400 font-semibold">سيطرة كاملة ونمو مستمر للأرباح</span>
                  </div>
                </div>

                <ul className="space-y-4 text-xs sm:text-sm text-gray-300">
                  <li className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span><strong className="text-white">صفر عمولات وسيطة:</strong> 100% من قيمة كل طلب تدخل في حسابك البنكي مباشرة.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span><strong className="text-white">استقبال طلبات 24 ساعة:</strong> العملاء يستعرضون المنتجات والمنيو ويطلبون بنقرة واحدة في أي وقت.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span><strong className="text-white">سهولة وسرعة الوصول:</strong> رابط مباشر ورسمي يعرض خدماتك وتفاصيل نشاطك لأي عميل بنقرة واحدة.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span><strong className="text-white">أصل رقمي دائم:</strong> تبني قاعدة بيانات ذهبية لعملائك لزيادة ولائهم ومبيعاتك التكرارية.</span>
                  </li>
                </ul>
              </div>

            </div>

          </div>
        )}

        {/* Gamelan Restaurant Link */}
        <div className="mt-10 p-5 sm:p-6 rounded-3xl bg-[#121212] text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 border border-white/10">
          <div className="space-y-1 text-right">
            <h3 className="text-base sm:text-lg font-bold text-white">
              مطعم غاميلان - Gamelan Restaurant
            </h3>
            <p className="text-gray-400 text-xs sm:text-sm">
              موقع مطعم غاميلان في ماليزيا (Dataran PHB)
            </p>
          </div>
          <a
            href="https://gamelanmly.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D4AF37] hover:bg-[#F3E5AB] text-black font-bold text-xs sm:text-sm shadow-md transition-all active:scale-95"
          >
            <span>زيارة موقع المطعم</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
}
