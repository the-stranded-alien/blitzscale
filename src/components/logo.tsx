import Link from "next/link";
import { LogoMark } from "@/components/logo-mark";
import { cn } from "@/lib/utils";

export function Logo({ onClick, className }: { onClick?: () => void; className?: string }) {
  return (
    <Link
      href="#top"
      onClick={onClick}
      aria-label="Blitzscale home"
      className={cn(
        "group flex w-fit items-center gap-2.5 font-display text-xl font-black uppercase tracking-tight text-ink",
        className,
      )}
    >
      <LogoMark className="h-10 w-10 -rotate-6 transition-transform duration-150 group-hover:rotate-0" />
      blitzscale
    </Link>
  );
}
