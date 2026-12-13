import type { Metadata } from "next";
import { css } from "@/styled-system/css";
import { PageShell } from "@/components/layout/PageShell";
import { Section } from "@/components/layout/Section";
import { Card, CardBody, CardTitle } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/LinkButton";
import { contactPage } from "@/lib/content/contact";
import { school } from "@/lib/content/home";

export const metadata: Metadata = {
  title: `${contactPage.title} — Albert Primary School`,
  description: contactPage.subtitle,
};

export default function ContactPage() {
  return (
    <PageShell title={contactPage.title} subtitle={contactPage.subtitle}>
      <Section>
        <div
          className={css({
            display: "grid",
            gap: "6",
            gridTemplateColumns: { base: "1fr", md: "repeat(2, 1fr)" },
            alignItems: "start",
          })}
        >
          <Card>
            <CardTitle as="h2">{contactPage.detailsHeading}</CardTitle>
            <div
              className={css({
                display: "flex",
                flexDirection: "column",
                gap: "3",
                mb: "5",
                lineHeight: "1.6",
              })}
            >
              <div>
                <p className={css({ fontWeight: "700", m: 0 })}>
                  {school.name}
                </p>
                {school.addressLines.map((line) => (
                  <p key={line} className={css({ m: 0, color: "muted" })}>
                    {line}
                  </p>
                ))}
              </div>

              <div>
                <p className={css({ m: 0 })}>
                  <strong>Telephone:</strong>{" "}
                  <a
                    href={school.phoneHref}
                    className={css({ color: "brand", fontWeight: "700" })}
                  >
                    {school.phone}
                  </a>
                </p>
                <p className={css({ m: 0 })}>
                  <strong>Email:</strong>{" "}
                  <a
                    href={school.emailHref}
                    className={css({ color: "brand", fontWeight: "700" })}
                  >
                    {school.email}
                  </a>
                </p>
              </div>

              <div>
                <p className={css({ m: 0 })}>
                  <strong>Reception hours:</strong> {contactPage.receptionHours}
                </p>
              </div>
            </div>

            <div
              className={css({ display: "flex", flexWrap: "wrap", gap: "3" })}
            >
              <LinkButton href={school.phoneHref} variant="solid" size="sm">
                Call {school.phone}
              </LinkButton>
              <LinkButton href={school.emailHref} variant="outline" size="sm">
                Email school office
              </LinkButton>
            </div>
          </Card>

          <Card>
            <CardTitle as="h2">{contactPage.enquiriesHeading}</CardTitle>
            <CardBody>{contactPage.enquiriesBody}</CardBody>
            <p
              className={css({
                fontSize: "0.95rem",
                color: "muted",
                lineHeight: "1.6",
                mb: "3",
              })}
            >
              {contactPage.emailNotice}
            </p>
            <p
              className={css({
                fontSize: "0.95rem",
                color: "muted",
                lineHeight: "1.6",
                mb: "3",
              })}
            >
              {contactPage.recordingNotice}
            </p>
            <p
              className={css({
                fontSize: "0.95rem",
                color: "fg",
                fontWeight: "600",
                lineHeight: "1.6",
                m: 0,
              })}
            >
              {contactPage.alncoNote}
            </p>
          </Card>
        </div>
      </Section>
    </PageShell>
  );
}
