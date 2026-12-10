"use client";

import Link from "next/link";
import { button } from "@/styled-system/recipes";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "secondary" | "outline" | "subtle";
  size?: "sm" | "md" | "lg";
  external?: boolean;
  className?: string;
};

export function LinkButton({
  href,
  children,
  variant = "solid",
  size = "md",
  external,
  className,
}: Props) {
  const classes = [button({ variant, size }), className]
    .filter(Boolean)
    .join(" ");

  if (
    external ||
    href.startsWith("http") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:")
  ) {
    return (
      <a
        href={href}
        className={classes}
        {...(href.startsWith("http")
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
