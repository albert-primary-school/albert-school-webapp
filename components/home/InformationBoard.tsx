import { css } from "@/styled-system/css";
import { informationBoard } from "@/lib/content/home";
import { Section } from "@/components/layout/Section";

export function InformationBoard() {
  return (
    <Section tone="muted" id="information-board">
      <h2
        className={css({
          fontFamily: "display",
          fontSize: { base: "1.75rem", md: "2rem" },
          mb: "3",
          color: "brand",
        })}
      >
        {informationBoard.title}
      </h2>
      <p
        className={css({
          fontSize: { base: "1.05rem", md: "1.15rem" },
          lineHeight: "1.7",
          maxW: "48rem",
          mb: "6",
        })}
      >
        {informationBoard.summary}
      </p>
      <h3
        className={css({
          fontFamily: "display",
          fontSize: "1.4rem",
          mb: "3",
        })}
      >
        {informationBoard.commitmentTitle}
      </h3>
      <div className={css({ display: "grid", gap: "3", maxW: "48rem" })}>
        {informationBoard.commitment.map((paragraph) => (
          <p
            key={paragraph.slice(0, 24)}
            className={css({ m: 0, color: "muted", lineHeight: "1.7" })}
          >
            {paragraph}
          </p>
        ))}
      </div>
    </Section>
  );
}
