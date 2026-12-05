import type { LucideIcon } from "lucide-react";
import { fills } from "@/theme";
import { cn } from "@/lib/utils";

// A square, ink-bordered tile holding an icon. `tone` cycles through the brand fills.
export function IconTile({
  icon: Icon,
  tone = 0,
  className,
}: {
  icon: LucideIcon;
  tone?: number;
  className?: string;
}) {
  const fill = fills[tone % fills.length];
  return (
    <div
      aria-hidden
      className={cn("brutal-sm icon-tile flex h-12 w-12 items-center justify-center", className)}
      style={{ backgroundColor: fill.bg, color: fill.fg }}
    >
      <Icon className="h-6 w-6" strokeWidth={2.25} />
    </div>
  );
}
