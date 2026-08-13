import Typography from "@mui/material/Typography";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <Reveal>
          <Typography variant="body2" color="primary" sx={{ fontWeight: 600 }}>
            {eyebrow}
          </Typography>
        </Reveal>
      ) : null}
      <Reveal delay={0.05}>
        <Typography
          variant="h2"
          color="text.primary"
          className="mt-3 text-balance"
        >
          {title}
        </Typography>
      </Reveal>
      {description ? (
        <Reveal delay={0.1}>
          <Typography
            variant="body1"
            color="text.secondary"
            className="mt-4 text-balance"
          >
            {description}
          </Typography>
        </Reveal>
      ) : null}
    </div>
  );
}
