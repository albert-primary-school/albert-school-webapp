import { css } from "@/styled-system/css";
import { mission } from "@/lib/content/home";
import { Section } from "@/components/layout/Section";
import { LinkButton } from "@/components/ui/LinkButton";

export function Mission() {
  return (
    <Section>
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
