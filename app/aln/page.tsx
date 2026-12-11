import type { Metadata } from "next";
import { css } from "@/styled-system/css";
import { PageShell } from "@/components/layout/PageShell";
import { Section } from "@/components/layout/Section";
import { Card, CardBody, CardTitle } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/LinkButton";
import { alnPage } from "@/lib/content/aln";

export const metadata: Metadata = {
  title: `${alnPage.title} — Albert Primary School`,
  description: alnPage.subtitle,
};

export default function AlnPage() {
  return (
    <PageShell title={alnPage.title} subtitle={alnPage.subtitle}>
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
              {alnPage.actHeading}
            </h2>
            {alnPage.actParagraphs.map((paragraph) => (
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

          <div
            className={css({
              display: "flex",
              flexDirection: "column",
              gap: "5",
            })}
          >
            <Card>
              <CardTitle>{alnPage.alncoHeading}</CardTitle>
              <p
                className={css({
                  fontWeight: "700",
                  fontSize: "1.05rem",
                  color: "brand",
                  m: 0,
                  mb: "2",
                })}
              >
                {alnPage.alncoName}
              </p>
              <CardBody>{alnPage.alncoBody}</CardBody>
              <LinkButton href="/contact" variant="solid" size="sm">
                Contact school office
              </LinkButton>
            </Card>

            <Card>
              <CardTitle>{alnPage.indexHeading}</CardTitle>
              <CardBody>{alnPage.indexBody}</CardBody>
              <LinkButton
                href={alnPage.valeAlnHref}
                variant="outline"
                size="sm"
                external
              >
                {alnPage.valeAlnLabel}
              </LinkButton>
            </Card>
          </div>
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
          {alnPage.documentsHeading}
        </h2>
        <div
          className={css({
            display: "grid",
            gap: "5",
            gridTemplateColumns: { base: "1fr", md: "repeat(2, 1fr)" },
          })}
        >
          {alnPage.documents.map((doc) => (
            <Card key={doc.id}>
              <CardTitle>{doc.title}</CardTitle>
              <CardBody>{doc.description}</CardBody>
              <p className={css({ fontSize: "0.85rem", color: "muted", m: 0 })}>
                Reference: {doc.fileName}
              </p>
            </Card>
          ))}
        </div>
      </Section>
    </PageShell>
  );
}
