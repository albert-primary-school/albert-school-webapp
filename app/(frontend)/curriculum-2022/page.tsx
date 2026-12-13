import type { Metadata } from "next";
import { css } from "@/styled-system/css";
import { PageShell } from "@/components/layout/PageShell";
import { Section } from "@/components/layout/Section";
import { Card, CardBody, CardTitle } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/LinkButton";
import { curriculumPage } from "@/lib/content/curriculum";

export const metadata: Metadata = {
  title: `${curriculumPage.title} — Albert Primary School`,
  description: curriculumPage.subtitle,
};

export default function CurriculumPage() {
  return (
    <PageShell title={curriculumPage.title} subtitle={curriculumPage.subtitle}>
      <Section>
        <div
          className={css({
            display: "grid",
            gap: "6",
            gridTemplateColumns: { base: "1fr", lg: "1.35fr 1fr" },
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
              {curriculumPage.summaryHeading}
            </h2>
            {curriculumPage.summaryParagraphs.map((paragraph) => (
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
            <CardTitle>{curriculumPage.consultationHeading}</CardTitle>
            <CardBody>{curriculumPage.consultationBody}</CardBody>
            <LinkButton href="/contact" variant="outline" size="sm">
              Contact the school
            </LinkButton>
          </Card>
        </div>
      </Section>

      <Section tone="muted">
        <h2
          className={css({
            fontFamily: "display",
            fontSize: { base: "1.8rem", md: "2.2rem" },
            color: "brand",
            m: 0,
            mb: "6",
          })}
        >
          {curriculumPage.documentsHeading}
        </h2>
        <div
          className={css({
            display: "grid",
            gap: "5",
            gridTemplateColumns: { base: "1fr", md: "repeat(2, 1fr)" },
          })}
        >
          {curriculumPage.documents.map((doc) => (
            <Card key={doc.id}>
              <CardTitle>{doc.title}</CardTitle>
              <CardBody>{doc.description}</CardBody>
              <p
                className={css({
                  fontSize: "0.85rem",
                  color: "muted",
                  mb: "4",
                })}
              >
                Reference: {doc.fileName}
              </p>
              <LinkButton href={doc.href} variant="solid" size="sm">
                {doc.cta}
              </LinkButton>
            </Card>
          ))}
        </div>
      </Section>
    </PageShell>
  );
}
