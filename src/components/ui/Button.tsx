import { cn } from "../../lib/utils";
import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cirqa-gold disabled:pointer-events-none disabled:opacity-50",
          {
            "gold-texture-btn": variant === "primary",
            "bg-white text-black hover:bg-gray-200": variant === "secondary",
            "border border-cirqa-border bg-transparent hover:bg-white/5 text-white": variant === "outline",
            "hover:bg-white/5 text-white": variant === "ghost",
            "h-9 px-4 text-xs": size === "sm",
            "h-12 px-8 text-sm tracking-wide": size === "md",
            "h-14 px-10 text-base tracking-wide": size === "lg",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
