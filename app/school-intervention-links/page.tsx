import type { Metadata } from "next";
import { css } from "@/styled-system/css";
import { PageShell } from "@/components/layout/PageShell";
import { Section } from "@/components/layout/Section";
import { Card, CardBody, CardTitle } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/LinkButton";
import { interventionLinksPage } from "@/lib/content/parents";

export const metadata: Metadata = {
  title: `${interventionLinksPage.title} — Albert Primary School`,
  description: interventionLinksPage.subtitle,
};

export default function SchoolInterventionLinksPage() {
  return (
    <PageShell
      title={interventionLinksPage.title}
      subtitle={interventionLinksPage.subtitle}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Parent Info", href: "/information-for-parents" },
        { label: interventionLinksPage.title },
      ]}
    >
      <Section>
        <p
          className={css({
            fontSize: "1.05rem",
            lineHeight: "1.7",
            maxW: "46rem",
            m: 0,
            mb: "8",
          })}
        >
          {interventionLinksPage.intro}
        </p>

        <div
          className={css({
            display: "grid",
            gap: "5",
            gridTemplateColumns: { base: "1fr", md: "repeat(3, 1fr)" },
          })}
        >
          {interventionLinksPage.resources.map((item) => (
            <Card key={item.id}>
              <CardTitle as="h2">{item.title}</CardTitle>
              <CardBody>{item.description}</CardBody>
              <LinkButton
                href={item.href}
                variant="solid"
                size="sm"
                external={item.external}
              >
                {item.cta}
              </LinkButton>
            </Card>
          ))}
        </div>
      </Section>
    </PageShell>
  );
}
