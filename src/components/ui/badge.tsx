import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  variant?: "default" | "secondary" | "gold" | "outline" | "success"
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const base = "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500/50"
  
  const variants = {
    default: "border-transparent bg-slate-900 text-white shadow",
    secondary: "border-transparent bg-slate-100 text-slate-800",
    gold: "border border-amber-300/60 bg-amber-50 text-amber-900 shadow-sm",
    outline: "border border-slate-200 text-slate-700 bg-white/60",
    success: "border border-emerald-200 bg-emerald-50 text-emerald-800"
  }

  return (
    <div className={cn(base, variants[variant], className)} {...props} />
  )
}

export { Badge }
