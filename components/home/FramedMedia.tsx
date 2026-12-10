"use client";

import Image from "next/image";
import { css } from "@/styled-system/css";
import { useThemeVariant } from "@/components/layout/ThemeProvider";

const navColorMap: Record<string, string> = {
  nav1: "var(--color-nav-1)",
  nav2: "var(--color-nav-2)",
  nav3: "var(--color-nav-3)",
  nav4: "var(--color-nav-4)",
  nav5: "var(--color-nav-5)",
  nav6: "var(--color-nav-6)",
};

type Props = {
  src: string;
  alt: string;
  colorToken?: keyof typeof navColorMap;
  size?: "sm" | "md" | "lg";
  className?: string;
};

export function FramedMedia({
  src,
  alt,
  colorToken = "nav1",
  size = "md",
  className,
}: Props) {
  const { variant } = useThemeVariant();
  const rainbow = variant.frameStyle === "rainbow";
  const thick = variant.frameStyle === "thick" || rainbow;
  const dim = size === "sm" ? 96 : size === "lg" ? 180 : 132;

  const borderColor = rainbow
    ? undefined
    : (navColorMap[colorToken] ?? "var(--frame-border)");

  return (
    <div
      className={[
        css({
          position: "relative",
          width: `${dim}px`,
          height: `${dim}px`,
          aspectRatio: "1 / 1",
          flexShrink: 0,
          borderRadius: "full",
          overflow: "hidden",
          borderWidth: thick ? "6px" : "4px",
          borderStyle: "solid",
          borderColor: rainbow ? "transparent" : undefined,
          boxShadow: "card",
          transition:
            "transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease",
          backgroundImage: rainbow
            ? "linear-gradient(white, white), linear-gradient(135deg, var(--color-nav-1), var(--color-nav-3), var(--color-nav-4), var(--color-nav-5))"
            : undefined,
          backgroundOrigin: rainbow ? "border-box" : undefined,
          backgroundClip: rainbow ? "padding-box, border-box" : undefined,
          _hover: {
            transform: "translateY(-4px) scale(1.04)",
            boxShadow: "0 16px 36px rgba(26, 31, 46, 0.18)",
          },
        }),
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={rainbow ? undefined : { borderColor }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={`${dim}px`}
        className={css({
          objectFit: "cover",
          objectPosition: "top center",
        })}
      />
    </div>
  );
}
