import type { Metadata } from "next";
import { css } from "@/styled-system/css";
import { PageShell } from "@/components/layout/PageShell";
import { Section } from "@/components/layout/Section";
import { Card, CardBody, CardTitle } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/LinkButton";
import {
  getTermlySheetGroups,
  termlySheetsPageMeta,
} from "@/lib/content/termly-sheets";

export const metadata: Metadata = {
  title: `${termlySheetsPageMeta.title} — Albert Primary School`,
  description: termlySheetsPageMeta.subtitle,
};

export default async function ParentTermlyInformationSheetsPage() {
  const groups = await getTermlySheetGroups();

  return (
    <PageShell
      title={termlySheetsPageMeta.title}
      subtitle={termlySheetsPageMeta.subtitle}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Parent Info", href: "/information-for-parents" },
        { label: "Termly Information Sheets" },
      ]}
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
            {termlySheetsPageMeta.libraryNote}
          </p>
          <LinkButton
            href="/information-for-parents"
            variant="outline"
            size="sm"
          >
            Back to Parent Info
          </LinkButton>
        </div>
      </Section>

      {groups.map((group, index) => (
        <Section
          key={group.id}
          id={group.id}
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
            {group.heading}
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
            {group.description}
          </p>

          <div
            className={css({
              display: "grid",
              gap: "5",
              gridTemplateColumns: {
                base: "1fr",
                sm: "repeat(2, 1fr)",
                lg: "repeat(4, 1fr)",
              },
            })}
          >
            {group.sheets.map((sheet) => (
              <Card key={sheet.id}>
                <p
                  className={css({
                    fontSize: "0.8rem",
                    fontWeight: "700",
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                    color: "brand",
                    m: 0,
                    mb: "1.5",
                  })}
                >
                  {sheet.termLabel}
                </p>
                <CardTitle>{sheet.yearGroup}</CardTitle>
                <CardBody>{sheet.summary}</CardBody>
                <p
                  className={css({
                    fontSize: "0.82rem",
                    color: "muted",
                    mb: "4",
                  })}
                >
                  Reference: {sheet.fileName}
                </p>
                {sheet.fileUrl ? (
                  <LinkButton
                    href={sheet.fileUrl}
                    variant="solid"
                    size="sm"
                    external
                  >
                    Download PDF
                  </LinkButton>
                ) : (
                  <LinkButton href="/contact" variant="outline" size="sm">
                    Request sheet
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
