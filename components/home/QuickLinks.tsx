"use client";

import Link from "next/link";
import { css } from "@/styled-system/css";
import { quickLinks } from "@/lib/content/home";
import { Section } from "@/components/layout/Section";
import { useThemeVariant } from "@/components/layout/ThemeProvider";

const colorMap: Record<string, string> = {
  nav1: "var(--color-nav-1)",
  nav2: "var(--color-nav-2)",
  nav3: "var(--color-nav-3)",
  nav4: "var(--color-nav-4)",
  nav5: "var(--color-nav-5)",
  nav6: "var(--color-nav-6)",
};

export function QuickLinks() {
  const { variant } = useThemeVariant();
  const lively = variant.motion !== "calm";

  return (
    <Section tone="muted" id="quick-links">
      <h2
        className={css({
          fontFamily: "display",
          fontSize: { base: "1.75rem", md: "2rem" },
          mb: "6",
          color: "brand",
        })}
      >
        Quick links
      </h2>
      <ul
        className={css({
          listStyle: "none",
          m: 0,
          p: 0,
          display: "grid",
          gap: "4",
          gridTemplateColumns: {
            base: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(3, 1fr)",
            xl: "repeat(5, 1fr)",
          },
        })}
      >
        {quickLinks.map((item, index) => (
          <li
            key={item.href}
            className="albert-pop-in"
            style={{ animationDelay: `${index * 70}ms` }}
          >
            <Link
              href={item.href}
              className={css({
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minH: { base: "88px", md: "120px" },
                px: "4",
                textAlign: "center",
                fontWeight: "700",
                fontFamily: "display",
                fontSize: { base: "1rem", md: "1.15rem" },
                borderRadius: "lg",
                borderWidth: "4px",
                borderStyle: "solid",
                bg: "surface",
                color: "ink",
                boxShadow: "card",
                transition:
                  "transform 0.2s ease, background 0.2s ease, color 0.2s ease, box-shadow 0.2s ease",
                _hover: {
                  transform: lively
                    ? "translateY(-6px) scale(1.03)"
                    : "translateY(-3px)",
                  color: "white",
                  boxShadow: "0 16px 32px rgba(26, 31, 46, 0.16)",
                },
              })}
              style={{ borderColor: colorMap[item.colorToken] }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor =
                  colorMap[item.colorToken];
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "";
              }}
              onFocus={(e) => {
                e.currentTarget.style.backgroundColor =
                  colorMap[item.colorToken];
              }}
              onBlur={(e) => {
                e.currentTarget.style.backgroundColor = "";
              }}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
