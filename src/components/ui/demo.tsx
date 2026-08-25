'use client'
import { SplineScene } from "@/components/ui/splite";
import { Card } from "@/components/ui/card"
import { Spotlight } from "@/components/ui/spotlight"

export function SplineSceneBasic() {
  return (
    <Card className="w-full h-[500px] bg-slate-900/[0.96] text-white relative overflow-hidden border-slate-800 shadow-2xl">
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="white"
      />
      <div className="flex flex-col md:flex-row h-full">
        {/* Left content */}
        <div className="flex-1 p-8 relative z-10 flex flex-col justify-center">
          <span className="text-amber-400 text-sm font-semibold tracking-wider mb-2">الشريف لتطوير الويب</span>
          <h1 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400">
            تجربة رقمية ثلاثية الأبعاد
          </h1>
          <p className="mt-4 text-neutral-300 max-w-lg leading-relaxed text-sm md:text-base">
            انقل موقعك إلى مستوى النخبة مع بيئات ثلاثية الأبعاد تفاعلية وسرعة فائقة تمنح عملاءك تجربة بصرية استثنائية.
          </p>
        </div>

        {/* Right content */}
        <div className="flex-1 relative min-h-[260px]">
          <SplineScene 
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            className="w-full h-full"
          />
        </div>
      </div>
    </Card>
  )
}
