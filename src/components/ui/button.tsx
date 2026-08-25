import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "secondary" | "ghost" | "gold" | "link"
  size?: "default" | "sm" | "lg" | "icon"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const base = "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]"
    
    const variants = {
      default: "bg-slate-900 text-white hover:bg-slate-800 shadow-md hover:shadow-lg",
      gold: "bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 text-white shadow-md hover:shadow-amber-500/25 hover:shadow-lg hover:brightness-105",
      outline: "border border-slate-300/80 bg-white/80 text-slate-800 hover:bg-slate-50 hover:border-slate-400 shadow-sm",
      secondary: "bg-slate-100 text-slate-800 hover:bg-slate-200/80",
      ghost: "hover:bg-slate-100 text-slate-700 hover:text-slate-900",
      link: "text-amber-600 underline-offset-4 hover:underline p-0 h-auto font-medium"
    }

    const sizes = {
      default: "h-11 px-5 py-2.5",
      sm: "h-9 rounded-lg px-3.5 text-xs",
      lg: "h-13 rounded-2xl px-7 text-base shadow-lg",
      icon: "h-10 w-10 p-0"
    }

    return (
      <button
        className={cn(base, variants[variant], sizes[size], className)}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
