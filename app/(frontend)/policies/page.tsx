import type { Metadata } from "next";
import { css } from "@/styled-system/css";
import { PageShell } from "@/components/layout/PageShell";
import { Section } from "@/components/layout/Section";
import { Card, CardBody, CardTitle } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/LinkButton";
import { getPolicyCategories, policiesPageMeta } from "@/lib/content/policies";

export const metadata: Metadata = {
  title: `${policiesPageMeta.title} — Albert Primary School`,
  description: policiesPageMeta.subtitle,
};

export default async function PoliciesPage() {
  const categories = await getPolicyCategories();

  return (
    <PageShell
      title={policiesPageMeta.title}
      subtitle={policiesPageMeta.subtitle}
    >
      <Section>
        <div
          className={css({
            p: { base: "4", md: "5" },
            borderRadius: "lg",
            bg: "surface.muted",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "border",
            display: "flex",
            flexDirection: { base: "column", md: "row" },
            alignItems: { base: "flex-start", md: "center" },
            justifyContent: "space-between",
            gap: "4",
          })}
        >
          <p
            className={css({
              m: 0,
              fontSize: "0.98rem",
              lineHeight: "1.6",
              color: "fg",
              maxW: "46rem",
            })}
          >
            {policiesPageMeta.libraryNote}
          </p>
          <LinkButton href="/contact" variant="outline" size="sm">
            Contact school office
          </LinkButton>
        </div>
      </Section>

      {categories.map((category, index) => (
        <Section
          key={category.id}
          id={category.id}
          tone={index % 2 === 0 ? "muted" : "default"}
        >
          <h2
            className={css({
              fontFamily: "display",
              fontSize: { base: "1.8rem", md: "2.2rem" },
              color: "brand",
              m: 0,
              mb: "2",
            })}
          >
            {category.heading}
          </h2>
          <p
            className={css({
              color: "muted",
              fontSize: "1rem",
              lineHeight: "1.6",
              maxW: "44rem",
              mt: 0,
              mb: "6",
            })}
          >
            {category.description}
          </p>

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
            {category.documents.map((doc) => (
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
                {doc.fileUrl ? (
                  <LinkButton
                    href={doc.fileUrl}
                    variant="solid"
                    size="sm"
                    external
                  >
                    Download document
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
      ))}
    </PageShell>
  );
}
