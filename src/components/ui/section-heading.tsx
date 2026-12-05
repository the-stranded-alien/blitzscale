import Typography from "@mui/material/Typography";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/reveal";
import { Scramble } from "@/components/anime/scramble";

export function SectionHeading({
  eyebrow,
  index,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  /** Section number shown before the eyebrow, e.g. "02". */
  index?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <Reveal>
          <span className="eyebrow inline-flex items-center gap-2 border-[3px] border-ink bg-ink px-3 py-1.5 text-lime">
            {index ? <span className="text-surface">{index} /</span> : null}
            <Scramble>{eyebrow}</Scramble>
          </span>
        </Reveal>
      ) : null}
      <Reveal delay={0.05}>
        <Typography variant="h2" color="text.primary" className="mt-5 text-balance">
          {title}
        </Typography>
      </Reveal>
      {description ? (
        <Reveal delay={0.1}>
          <Typography
            variant="body1"
            color="text.secondary"
            className={cn("mt-5 max-w-2xl text-balance", align === "center" && "mx-auto")}
          >
            {description}
          </Typography>
        </Reveal>
      ) : null}
    </div>
  );
}
