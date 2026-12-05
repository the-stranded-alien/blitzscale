"use client";

import Button, { type ButtonProps } from "@mui/material/Button";
import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "lime";

const variantProps: Record<Variant, Pick<ButtonProps, "variant" | "color">> = {
  primary: { variant: "contained", color: "primary" },
  lime: { variant: "contained", color: "tertiary" },
  secondary: { variant: "outlined", color: "inherit" },
  ghost: { variant: "text", color: "inherit" },
};

type ButtonLinkProps = {
  variant?: Variant;
  className?: string;
  href: string;
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

export function ButtonLink({
  variant = "primary",
  className,
  href,
  children,
  onClick,
}: ButtonLinkProps) {
  return (
    <Button
      component={Link}
      href={href}
      className={className}
      onClick={onClick}
      {...variantProps[variant]}
    >
      {children}
    </Button>
  );
}
