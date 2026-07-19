import { cn } from "@/lib/utils";
import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

const styles = {
  primary:
    "bg-accent text-accent-foreground hover:bg-accent/90 shadow-[0_0_0_1px_rgba(215,255,61,0.4)]",
  secondary:
    "bg-surface-2 text-foreground border border-border hover:border-white/25 hover:bg-white/[0.06]",
  ghost: "text-foreground hover:bg-white/[0.06]",
};

type ButtonProps = {
  variant?: keyof typeof styles;
  className?: string;
} & ComponentPropsWithoutRef<"a">;

export function ButtonLink({
  variant = "primary",
  className,
  href,
  children,
  ...props
}: ButtonProps) {
  return (
    <Link
      href={href ?? "#"}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-200",
        styles[variant],
        className,
      )}
      {...props}
    >
      {children}
    </Link>
  );
}
