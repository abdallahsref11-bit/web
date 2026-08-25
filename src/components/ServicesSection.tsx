import { SERVICES } from '@/data/portfolioData';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Layout, 
  ShoppingBag, 
  Flame, 
  Zap, 
  CheckCircle2, 
  Clock, 
  ArrowLeft,
  Sparkles,
  Users
} from 'lucide-react';
import { DEVELOPER_INFO } from '@/data/portfolioData';

const serviceIcons: Record<string, any> = {
  Layout,
  ShoppingBag,
  Flame,
  Zap
};

export function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24 bg-[#0A0A0A] border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="mb-3 flex items-center justify-center gap-2">
            <div className="w-8 h-[1.5px] bg-[#D4AF37]"></div>
            <span className="text-[#D4AF37] text-xs uppercase tracking-wider font-bold font-mono">خدمات وحلول متكاملة</span>
            <div className="w-8 h-[1.5px] bg-[#D4AF37]"></div>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            ما الذي أقدمه لمشروعك وعلامتك التجارية؟
          </h2>
          <p className="mt-3 text-gray-400 text-sm sm:text-base leading-relaxed">
            خدمات متخصصة ومصممة هندسياً لرفع كفاءة أعمالك، تسريع مبيعاتك، وجذب العملاء ذوي القيمة العالية.
          </p>
        </div>

        {/* Services Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {SERVICES.map((service) => {
            const Icon = serviceIcons[service.icon] || Layout;
            return (
              <Card
                key={service.id}
                id={`service-card-${service.id}`}
                className="bg-[#121212] border-white/10 shadow-2xl hover:border-[#D4AF37]/50 transition-all duration-300 rounded-3xl p-2 group flex flex-col justify-between"
              >
                <CardContent className="p-6 sm:p-7 space-y-5 text-right">
                  <div className="flex items-start justify-between">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 text-[#D4AF37] flex items-center justify-center shadow-md group-hover:scale-105 group-hover:bg-[#D4AF37] group-hover:text-black transition-all duration-300">
                      <Icon className="w-7 h-7" />
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 text-gray-300 text-xs font-bold font-mono border border-white/5">
                      <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>{service.deliveryTime}</span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-gray-300 leading-relaxed font-normal">
                      {service.description}
                    </p>
                  </div>

                  {/* Deliverables List */}
                  <div className="space-y-2 pt-2 border-t border-white/10">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block font-mono">
                      المخرجات والمزايا المضمنة:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {service.features.map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-gray-300 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Ideal For Target */}
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/5 text-xs text-gray-300 flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span><strong className="text-white">مثالي لـ:</strong> {service.idealFor}</span>
                  </div>
                </CardContent>

                {/* Bottom Card CTA */}
                <div className="p-6 sm:p-7 pt-0 border-t border-white/10">
                  <a
                    href={`${DEVELOPER_INFO.whatsappUrl}?text=${encodeURIComponent(`مرحباً أستاذ عبدالله الشريف، أرغب بالاستفسار عن خدمة: ${service.title}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-white/5 hover:bg-[#D4AF37] hover:text-black text-white text-xs font-bold transition-all duration-300 border border-white/10 shadow-md group-hover:border-[#D4AF37]/40"
                  >
                    <span>طلب هذه الخدمة والتفاصيل</span>
                    <ArrowLeft className="w-4 h-4 text-[#D4AF37] group-hover:text-black" />
                  </a>
                </div>
              </Card>
            );
          })}
        </div>

      </div>
    </section>
  );
}
