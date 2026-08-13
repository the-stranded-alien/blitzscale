import Chip from "@mui/material/Chip";

const stack = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Tailwind CSS",
  "PostgreSQL",
  "AWS",
  "Vercel",
  "Docker",
  "Python",
  "GraphQL",
  "OpenAI",
];

const items = [...stack, ...stack];

export function TechMarquee() {
  return (
    <section className="border-y border-border bg-surface/40 py-8">
      <div className="mask-fade-x overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-3">
          {items.map((item, i) => (
            <Chip key={`${item}-${i}`} label={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
