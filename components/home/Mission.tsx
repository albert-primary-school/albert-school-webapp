"use client";

import { css } from "@/styled-system/css";
import { mission, strapline } from "@/lib/content/home";
import { Section } from "@/components/layout/Section";
import { LinkButton } from "@/components/ui/LinkButton";
import { useThemeVariant } from "@/components/layout/ThemeProvider";

export function Mission() {
  const { variant } = useThemeVariant();
  const split = variant.straplineLayout === "split";

  return (
    <Section>
      {split ? (
        <div
          className={css({
            display: "grid",
            gridTemplateColumns: { base: "1fr", md: "1fr 1fr" },
            gap: "4",
            mb: "6",
          })}
        >
          <p
            className={css({
              fontFamily: "display",
              fontSize: { base: "1.5rem", md: "1.75rem" },
              fontWeight: "700",
              color: "brand",
              m: 0,
            })}
          >
            {strapline.en}
          </p>
          <p
            className={css({
              fontFamily: "display",
              fontSize: { base: "1.5rem", md: "1.75rem" },
              fontWeight: "700",
              color: "secondary",
              m: 0,
            })}
          >
            {strapline.cy}
          </p>
        </div>
      ) : (
        <h1
          className={css({
            fontFamily: "display",
            fontSize: { base: "1.75rem", md: "2.25rem", xl: "2.5rem" },
            lineHeight: "1.2",
            mb: "4",
            color: "brand",
          })}
        >
          {mission.headline}
        </h1>
      )}

      <p
        className={css({
          fontSize: { base: "1.05rem", md: "1.15rem" },
          lineHeight: "1.7",
          maxW: "48rem",
          mb: "4",
        })}
      >
        {mission.lead}
      </p>
      <p
        className={css({
          color: "muted",
          lineHeight: "1.7",
          maxW: "48rem",
          mb: "6",
        })}
      >
        {mission.body}
      </p>
      <LinkButton href={mission.ctaHref} variant="solid">
        {mission.ctaLabel}
      </LinkButton>
    </Section>
  );
}
