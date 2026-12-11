import type { Metadata } from "next";
import { css } from "@/styled-system/css";
import { PageShell } from "@/components/layout/PageShell";
import { Section } from "@/components/layout/Section";
import { Card, CardBody, CardTitle } from "@/components/ui/Card";
import { pupilCouncilPage } from "@/lib/content/pupil-council";

export const metadata: Metadata = {
  title: `${pupilCouncilPage.title} — Albert Primary School`,
  description: pupilCouncilPage.subtitle,
};

export default function PupilCouncilPage() {
  return (
    <PageShell
      title={pupilCouncilPage.title}
      subtitle={pupilCouncilPage.subtitle}
    >
      <Section>
        <div
          className={css({
            display: "grid",
            gap: "6",
            gridTemplateColumns: { base: "1fr", lg: "1.25fr 1fr" },
            alignItems: "start",
          })}
        >
          <div>
            <h2
              className={css({
                fontFamily: "display",
                fontSize: { base: "1.8rem", md: "2.2rem" },
                color: "brand",
                m: 0,
                mb: "4",
              })}
            >
              {pupilCouncilPage.introHeading}
            </h2>
            {pupilCouncilPage.introParagraphs.map((paragraph) => (
              <p
                key={paragraph}
                className={css({
                  fontSize: "1.05rem",
                  lineHeight: "1.7",
                  color: "fg",
                  mb: "4",
                })}
              >
                {paragraph}
              </p>
            ))}
          </div>

          <Card>
            <CardTitle>{pupilCouncilPage.articleHeading}</CardTitle>
            <blockquote
              className={css({
                m: 0,
                mb: "4",
                p: "4",
                borderLeftWidth: "4px",
                borderLeftStyle: "solid",
                borderLeftColor: "secondary",
                bg: "surface.muted",
                borderRadius: "md",
                fontStyle: "italic",
                fontSize: "1.05rem",
                lineHeight: "1.6",
                color: "fg",
              })}
            >
              &ldquo;{pupilCouncilPage.articleQuote}&rdquo;
            </blockquote>
            <CardBody>{pupilCouncilPage.articleBody}</CardBody>
          </Card>
        </div>
      </Section>
    </PageShell>
  );
}
