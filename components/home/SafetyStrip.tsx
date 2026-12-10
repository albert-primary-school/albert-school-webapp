import { css } from "@/styled-system/css";
import { safety } from "@/lib/content/home";
import { Section } from "@/components/layout/Section";
import { LinkButton } from "@/components/ui/LinkButton";

export function SafetyStrip() {
  return (
    <Section>
      <h2
        className={css({
          fontFamily: "display",
          fontSize: { base: "1.75rem", md: "2rem" },
          mb: "3",
          color: "brand",
        })}
      >
        {safety.title}
      </h2>
      <p className={css({ mb: "2", lineHeight: "1.6", maxW: "44rem" })}>
        {safety.socialHeading}
      </p>
      <p className={css({ color: "muted", mb: "4", maxW: "44rem" })}>
        {safety.parentInfoHint}
      </p>
      <p className={css({ fontWeight: "700", mb: "5" })}>
        {safety.rightToBeSafe}
      </p>
      <div className={css({ display: "flex", flexWrap: "wrap", gap: "3" })}>
        <LinkButton href="/information-for-parents" variant="solid">
          Parent Info
        </LinkButton>
        <LinkButton href={safety.ceopHref} variant="secondary" external>
          CEOP safety centre
        </LinkButton>
      </div>
    </Section>
  );
}
