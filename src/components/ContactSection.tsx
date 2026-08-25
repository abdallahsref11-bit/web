import React, { useState } from 'react';
import { DEVELOPER_INFO } from '@/data/portfolioData';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Phone, 
  Mail, 
  MessageCircle, 
  MapPin, 
  Send, 
  CheckCircle2, 
  Clock, 
  Copy, 
  Check, 
  ExternalLink,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';

export function ContactSection() {
  const [name, setName] = useState('');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [projectCategory, setProjectCategory] = useState('موقع شركة / تعريفي');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phoneOrEmail || !message) return;

    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.7 }
    });

    setIsSubmitted(true);

    // Also auto-prepare WhatsApp message
    const waText = `مرحباً أستاذ الشريف،
الاسم: ${name}
وسيلة الاتصال: ${phoneOrEmail}
نوع المشروع المطلوب: ${projectCategory}
تفاصيل الاستفسار: ${message}`;

    const waUrl = `${DEVELOPER_INFO.whatsappUrl}?text=${encodeURIComponent(waText)}`;
    
    // Open in 800ms
    setTimeout(() => {
      window.open(waUrl, '_blank');
    }, 800);
  };

  const copyToClipboard = (text: string, type: 'phone' | 'email') => {
    navigator.clipboard.writeText(text);
    if (type === 'phone') {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } else {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-[#0A0A0A] border-t border-white/10 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="mb-3 flex items-center justify-center gap-2">
            <div className="w-8 h-[1.5px] bg-[#D4AF37]"></div>
            <span className="text-[#D4AF37] text-xs uppercase tracking-wider font-bold font-mono">ابدأ مشروعك اليوم</span>
            <div className="w-8 h-[1.5px] bg-[#D4AF37]"></div>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            تواصل مباشرة مع عبدالله الشريف
          </h2>
          <p className="mt-3 text-gray-400 text-sm sm:text-base leading-relaxed">
            جاهز لتحويل فكرتك إلى واقع رقمي متألق. أرسل استفسارك وسأرد عليك خلال أقل من ساعتين لمناقشة خطة العمل والتكلفة.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-5xl mx-auto">
          
          {/* Left Column: Direct Contact Info & Quick Badges */}
          <div className="lg:col-span-5 space-y-6 text-right">
            
            {/* Phone & WhatsApp Card */}
            <div className="p-6 rounded-3xl bg-[#121212] border border-white/10 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-400 uppercase font-mono">هاتف واتصال فوري</span>
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-[11px] font-bold border border-emerald-500/20">
                  متاح الآن 🟢
                </span>
              </div>

              <div className="flex items-center justify-between">
                <a
                  href={`tel:${DEVELOPER_INFO.phoneRaw}`}
                  className="text-lg sm:text-xl font-black text-white font-mono hover:text-[#D4AF37] transition-colors"
                  dir="ltr"
                >
                  {DEVELOPER_INFO.phone}
                </a>

                <button
                  onClick={() => copyToClipboard(DEVELOPER_INFO.phone, 'phone')}
                  className="p-2.5 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-white transition-all text-xs flex items-center gap-1"
                  title="نسخ الرقم"
                >
                  {copiedPhone ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <a
                href={DEVELOPER_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-lg transition-all active:scale-95"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>محادثة واتساب فورية</span>
              </a>
            </div>

            {/* Email Card */}
            <div className="p-6 rounded-3xl bg-[#121212] border border-white/10 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-400 uppercase font-mono">البريد الإلكتروني المباشر</span>
                <Mail className="w-4 h-4 text-[#D4AF37]" />
              </div>

              <div className="flex items-center justify-between">
                <a
                  href={`mailto:${DEVELOPER_INFO.email}`}
                  className="text-sm sm:text-base font-bold text-white hover:underline hover:text-[#D4AF37]"
                >
                  {DEVELOPER_INFO.email}
                </a>

                <button
                  onClick={() => copyToClipboard(DEVELOPER_INFO.email, 'email')}
                  className="p-2.5 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-white transition-all text-xs flex items-center gap-1"
                  title="نسخ الإيميل"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Location & Response Guarantee */}
            <div className="p-6 rounded-3xl bg-[#121212] border border-white/10 text-xs text-gray-300 space-y-3">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block font-bold">الموقع والمركز:</strong>
                  <span>{DEVELOPER_INFO.location}</span>
                  <span className="block text-[11px] text-gray-500 font-mono mt-0.5">Plus Code: 4H5M+46 Shah Alam, Selangor</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 pt-2 border-t border-white/10">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block font-bold">ضمان سرعة الرد:</strong>
                  <span>خلال أقل من ساعتين طوال أيام الأسبوع</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Quick Inquiry Form */}
          <div className="lg:col-span-7">
            <Card className="bg-[#121212] border-white/10 shadow-2xl rounded-3xl p-6 sm:p-8 text-right">
              <CardContent className="p-0">
                
                {isSubmitted ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">
                      تم استلام استفسارك بنجاح!
                    </h3>
                    <p className="text-sm text-gray-300 max-w-md mx-auto leading-relaxed">
                      شكراً لتواصلك يا <strong className="text-white">{name}</strong>. تم تجهيز رسالتك أيضاً في الواتساب وسيتواصل معك عبدالله الشريف في أقرب وقت.
                    </p>
                    <div className="pt-4">
                      <Button
                        variant="outline"
                        className="rounded-full border-white/20 text-white hover:bg-white/10"
                        onClick={() => setIsSubmitted(false)}
                      >
                        إرسال رسالة أخرى
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4" id="quick-contact-form">
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-300 block">
                          الاسم الكريم: *
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="مثال: خالد محمد"
                          className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-gray-500 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37] transition-all text-right"
                        />
                      </div>

                      {/* Phone or Email */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-gray-300 block">
                          رقم الهاتف أو البريد الإلكتروني: *
                        </label>
                        <input
                          type="text"
                          required
                          value={phoneOrEmail}
                          onChange={(e) => setPhoneOrEmail(e.target.value)}
                          placeholder="مثال: 01128778837 أو email@domain.com"
                          className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-gray-500 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37] transition-all text-right"
                          dir="auto"
                        />
                      </div>
                    </div>

                    {/* Project Category */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-300 block">
                        نوع المشروع المستهدف:
                      </label>
                      <select
                        value={projectCategory}
                        onChange={(e) => setProjectCategory(e.target.value)}
                        className="w-full px-4 py-3 rounded-2xl bg-[#1A1A1A] border border-white/10 text-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37] transition-all text-right"
                      >
                        <option value="موقع شركة / تعريفي">موقع شركة أو مؤسسة أو مكتب أعمال</option>
                        <option value="متجر إلكتروني وقوائم ذكية">متجر إلكتروني أو قائمة مطعم ذكية</option>
                        <option value="بوابة طبية أو حجز عيادات">بوابة طبية أو حجز عيادات واستشارات</option>
                        <option value="منصة عقارية ونظام بحث">منصة عقارية أو نظام بحث تفاعلي</option>
                        <option value="صفحة هبوط إعلانية (Landing Page)">صفحة هبوط إعلانية وتحويل مبيعات</option>
                        <option value="تطبيق ويب مخصص أو فكرة مبتكرة">تطبيق ويب مخصص أو فكرة جديدة</option>
                      </select>
                    </div>

                    {/* Message Details */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-gray-300 block">
                        تفاصيل المشروع ورؤيتك: *
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="اكتب نبذة عن مشروعك، الميزات المطلوبة، أو أي متطلبات خاصة ترغب بها..."
                        className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-gray-500 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37] transition-all text-right resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      id="contact-submit-btn"
                      className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#D4AF37] hover:bg-[#F3E5AB] text-black text-xs sm:text-sm font-extrabold shadow-lg transition-all duration-300 active:scale-95"
                    >
                      <Send className="w-4 h-4 text-black" />
                      <span>إرسال الاستفسار والبدء فوراً</span>
                    </button>

                    <p className="text-[11px] text-gray-500 text-center">
                      🔒 معلوماتك آمنة وسرية تماماً ولن يتم مشاركتها مع أي طرف ثالث.
                    </p>

                  </form>
                )}

              </CardContent>
            </Card>
          </div>

        </div>

      </div>
    </section>
  );
}
