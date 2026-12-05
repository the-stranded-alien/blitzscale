import { cn } from "@/lib/utils";

// Small mono label with a 2px ink border; the brutal stand-in for a chip.
export function Tag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center border-2 border-ink bg-surface px-2 py-0.5 font-mono text-[11px] font-semibold text-ink",
        className,
      )}
    >
      {children}
    </span>
  );
}
