import type { Metadata } from "next";
import { css } from "@/styled-system/css";
import { PageShell } from "@/components/layout/PageShell";
import { Section } from "@/components/layout/Section";
import { Card, CardBody, CardTitle } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/LinkButton";
import { parentPayPage } from "@/lib/content/parents";

export const metadata: Metadata = {
  title: `${parentPayPage.title} — Albert Primary School`,
  description: parentPayPage.subtitle,
};

export default function ParentPayPage() {
  return (
    <PageShell
      title={parentPayPage.title}
      subtitle={parentPayPage.subtitle}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Parent Info", href: "/information-for-parents" },
        { label: parentPayPage.title },
      ]}
    >
      <Section>
        <div
          className={css({
            display: "grid",
            gap: "6",
            gridTemplateColumns: { base: "1fr", lg: "1.3fr 1fr" },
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
              {parentPayPage.overviewHeading}
            </h2>
            {parentPayPage.overviewParagraphs.map((paragraph) => (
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
            <div className={css({ mt: "6" })}>
              <LinkButton
                href={parentPayPage.portalHref}
                variant="solid"
                size="lg"
                external
              >
                {parentPayPage.portalLabel}
              </LinkButton>
            </div>
          </div>

          <Card>
            <CardTitle>{parentPayPage.gettingStartedHeading}</CardTitle>
            <ol
              className={css({
                pl: "5",
                m: 0,
                mb: "5",
                display: "flex",
                flexDirection: "column",
                gap: "3",
                color: "muted",
                lineHeight: "1.6",
              })}
            >
              {parentPayPage.gettingStartedSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <CardBody>
              Need help with your login? Contact the school office during term
              time.
            </CardBody>
            <LinkButton href="/contact" variant="outline" size="sm">
              School office contact
            </LinkButton>
          </Card>
        </div>
      </Section>
    </PageShell>
  );
}
