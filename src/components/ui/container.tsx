import MuiContainer from "@mui/material/Container";
import { cn } from "@/lib/utils";

export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <MuiContainer
      maxWidth="lg"
      disableGutters
      className={cn("px-6 lg:px-8", className)}
    >
      {children}
    </MuiContainer>
  );
}
