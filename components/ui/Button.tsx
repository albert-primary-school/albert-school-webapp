"use client";

import { Button as RacButton, type ButtonProps } from "react-aria-components";
import { button } from "@/styled-system/recipes";

type Props = ButtonProps & {
  variant?: "solid" | "secondary" | "outline" | "subtle";
  size?: "sm" | "md" | "lg";
  className?: string;
};

export function Button({
  variant = "solid",
  size = "md",
  className,
  ...props
}: Props) {
  return (
    <RacButton
      {...props}
      className={[button({ variant, size }), className]
        .filter(Boolean)
        .join(" ")}
    />
  );
}
