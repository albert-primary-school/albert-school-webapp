import type { Metadata } from "next";
import { css } from "@/styled-system/css";
import { PageShell } from "@/components/layout/PageShell";
import { Section } from "@/components/layout/Section";
import { Card, CardBody, CardTitle } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/LinkButton";
import { getNewsletters, newsPageMeta } from "@/lib/content/news";

export const metadata: Metadata = {
  title: `${newsPageMeta.title} — Albert Primary School`,
  description: newsPageMeta.subtitle,
};

export default async function NewsInfoPage() {
  const newsletters = await getNewsletters();

  return (
    <PageShell title={newsPageMeta.title} subtitle={newsPageMeta.subtitle}>
      <Section>
        <div
          className={css({
            display: "flex",
            flexDirection: { base: "column", md: "row" },
            justifyContent: "space-between",
            alignItems: { base: "flex-start", md: "flex-end" },
            gap: "4",
            mb: "6",
          })}
        >
          <div>
            <h2
              className={css({
                fontFamily: "display",
                fontSize: { base: "1.8rem", md: "2.2rem" },
                color: "brand",
                m: 0,
                mb: "2",
              })}
            >
              {newsPageMeta.archiveHeading}
            </h2>
            <p
              className={css({
                fontSize: "0.98rem",
                lineHeight: "1.6",
                color: "muted",
                maxW: "44rem",
                m: 0,
              })}
            >
              {newsPageMeta.archiveNote}
            </p>
          </div>
          <LinkButton href="/contact" variant="outline" size="sm">
            Contact school office
          </LinkButton>
        </div>

        <div
          className={css({
            display: "grid",
            gap: "5",
            gridTemplateColumns: {
              base: "1fr",
              md: "repeat(2, 1fr)",
              xl: "repeat(3, 1fr)",
            },
          })}
        >
          {newsletters.map((item) => (
            <Card key={item.id}>
              <p
                className={css({
                  fontSize: "0.82rem",
                  fontWeight: "700",
                  textTransform: "uppercase",
                  letterSpacing: "0.04em",
                  color: "brand",
                  m: 0,
                  mb: "2",
                })}
              >
                {item.term} · {item.publishedDate}
              </p>
              <CardTitle>{item.title}</CardTitle>
              <CardBody>{item.summary}</CardBody>
              <p
                className={css({
                  fontSize: "0.85rem",
                  color: "muted",
                  mb: "4",
                })}
              >
                Reference: {item.fileName}
              </p>
              {item.fileUrl ? (
                <LinkButton
                  href={item.fileUrl}
                  variant="solid"
                  size="sm"
                  external
                >
                  Download PDF
                </LinkButton>
              ) : (
                <LinkButton href="/contact" variant="outline" size="sm">
                  Request copy
                </LinkButton>
              )}
            </Card>
          ))}
        </div>
      </Section>
    </PageShell>
  );
}
