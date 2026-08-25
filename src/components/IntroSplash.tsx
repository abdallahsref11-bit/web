import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Code2 } from 'lucide-react';

interface IntroSplashProps {
  onComplete: () => void;
}

export function IntroSplash({ onComplete }: IntroSplashProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Auto-advance smoothly after 2.5s without requiring manual button click
    const timer = setTimeout(() => {
      handleFinish();
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  const handleFinish = () => {
    setIsVisible(false);
    setTimeout(onComplete, 600);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          id="intro-splash-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#080808] text-white overflow-hidden select-none"
        >
          {/* Subtle Royal Gold Ambient Gradients */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-[#D4AF37]/15 via-transparent to-[#B8902A]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(#222_1px,transparent_1px)] [background-size:24px_24px] opacity-30 pointer-events-none" />

          {/* Center Brand Emblem Animation */}
          <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-lg">
            
            {/* Animated Royal Logo Container */}
            <motion.div
              initial={{ scale: 0.7, opacity: 0, y: -20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="relative mb-6"
            >
              {/* Pulsing Gold Glow Ring */}
              <motion.div
                animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.7, 0.3] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-[#D4AF37]/30 via-[#B8902A]/40 to-[#D4AF37]/30 blur-xl"
              />

              {/* Royal Logo Box */}
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-[#141414] border border-[#D4AF37]/40 shadow-[0_20px_50px_rgba(212,175,55,0.2)] flex flex-col items-center justify-center p-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#1A1A1A] to-[#0A0A0A] border border-[#D4AF37]/30 flex items-center justify-center shadow-inner">
                  <span className="text-2xl font-black text-[#D4AF37] font-serif tracking-wider">ش</span>
                </div>
                <div className="flex items-center gap-1 mt-2">
                  <Sparkles className="w-3 h-3 text-[#D4AF37] fill-[#D4AF37]" />
                  <span className="text-[10px] font-bold tracking-widest text-[#D4AF37] uppercase font-mono">ALSHAREIF</span>
                </div>
              </div>
            </motion.div>

            {/* Brand Title with Sequential Fade In */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7, ease: "easeOut" }}
              className="space-y-2.5"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-semibold">
                <Code2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>استوديو التطوير والتصميم الرقمي الاحترافي</span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                الشريف لتصميم وتطوير المواقع
              </h1>
              
              <p className="text-sm sm:text-base text-gray-400 font-medium max-w-sm mx-auto">
                منصات رقمية راقية، هندسة برمجية متقنة، وسرعة فائقة
              </p>
            </motion.div>

            {/* Developer Subtitle */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.6 }}
              className="mt-6 pt-4 border-t border-white/10 w-full flex items-center justify-between text-xs text-gray-400 font-mono"
            >
              <span>المطور: <strong className="text-[#D4AF37]">الشريف</strong></span>
              <span className="text-gray-400 font-medium">UI/UX & Web Solutions</span>
            </motion.div>

          </div>

          {/* Luxury Gold Progress Bar at Bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/5">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 2.5, ease: "easeInOut" }}
              className="h-full bg-gradient-to-r from-[#B8902A] via-[#D4AF37] to-[#F3E5AB]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

