import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "ghost" | "link" | "outline"
    size?: "default" | "sm" | "lg" | "icon"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "default", ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    // Base Styles (Friendly Confidence + Motion)
                    "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm font-bold ring-offset-white transition-all duration-200 ease-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-black focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
                    {
                        // Primary (Yellow - Action)
                        // Hover: darken slightly, lift 2-3px, soft shadow
                        "bg-brand-yellow text-brand-black hover:bg-[#E09B1F] hover:-translate-y-0.5 hover:shadow-lg": variant === "primary",

                        // Secondary (Black Border)
                        // Hover: fill black, text white, smooth fade
                        "border-2 border-brand-black bg-transparent text-brand-black hover:bg-brand-black hover:text-white": variant === "secondary",

                        // Ghost / Outline (Subtle)
                        "hover:bg-gray-100 hover:text-brand-black": variant === "ghost",
                        "border border-gray-200 bg-white hover:bg-gray-50 text-gray-700": variant === "outline",

                        // Link (Yellow Underline)
                        "text-brand-black underline-offset-4 decoration-brand-yellow decoration-2 hover:underline": variant === "link",

                        // Sizes
                        "h-11 px-6": size === "default",
                        "h-9 rounded-md px-3": size === "sm",
                        "h-14 rounded-lg px-8 text-base": size === "lg",
                        "h-10 w-10": size === "icon",
                    },
                    className
                )}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"

export { Button }
