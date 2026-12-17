import type { Metadata } from "next";
import { css } from "@/styled-system/css";
import { PageShell } from "@/components/layout/PageShell";
import { Section } from "@/components/layout/Section";
import { InstallAppButton } from "@/components/pwa/InstallAppButton";
import { Card, CardBody, CardTitle } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/LinkButton";
import { parentsHubPage } from "@/lib/content/parents";

export const metadata: Metadata = {
  title: `${parentsHubPage.title} — Albert Primary School`,
  description: parentsHubPage.subtitle,
};

export default function InformationForParentsPage() {
  return (
    <PageShell title={parentsHubPage.title} subtitle={parentsHubPage.subtitle}>
      <Section>
        <h2
          className={css({
            fontFamily: "display",
            fontSize: { base: "1.8rem", md: "2.2rem" },
            color: "brand",
            m: 0,
            mb: "3",
          })}
        >
          Install the school app
        </h2>
        <p className={css({ color: "muted", maxW: "40rem", mb: "4" })}>
          Add Albert Primary to your home screen for class calendars and
          optional notifications. On iPhone, tap Share then Add to Home Screen,
          then open the app from your home screen before enabling notifications.
          Android Chrome can install in one tap.
        </p>
        <div
          className={css({
            display: "flex",
            flexWrap: "wrap",
            gap: "3",
            mb: "8",
            alignItems: "center",
          })}
        >
          <InstallAppButton />
          <LinkButton href="/classes" variant="outline" size="sm">
            Browse classes
          </LinkButton>
        </div>

        <h2
          className={css({
            fontFamily: "display",
            fontSize: { base: "1.8rem", md: "2.2rem" },
            color: "brand",
            m: 0,
            mb: "6",
          })}
        >
          {parentsHubPage.subpagesHeading}
        </h2>
        <div
          className={css({
            display: "grid",
            gap: "5",
            gridTemplateColumns: { base: "1fr", md: "repeat(3, 1fr)" },
          })}
        >
          {parentsHubPage.subpages.map((item) => (
            <Card key={item.id}>
              <CardTitle>{item.title}</CardTitle>
              <CardBody>{item.description}</CardBody>
              <LinkButton href={item.href} variant="solid" size="sm">
                {item.cta}
              </LinkButton>
            </Card>
          ))}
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
          {parentsHubPage.schoolResourcesHeading}
        </h2>
        <div
          className={css({
            display: "grid",
            gap: "5",
            gridTemplateColumns: { base: "1fr", md: "repeat(2, 1fr)" },
          })}
        >
          {parentsHubPage.schoolResources.map((resource) => (
            <Card key={resource.id}>
              <CardTitle>{resource.title}</CardTitle>
              <CardBody>{resource.description}</CardBody>
              <p className={css({ fontSize: "0.85rem", color: "muted", m: 0 })}>
                {resource.detail}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="wellbeing">
        <h2
          className={css({
            fontFamily: "display",
            fontSize: { base: "1.8rem", md: "2.2rem" },
            color: "brand",
            m: 0,
            mb: "6",
          })}
        >
          {parentsHubPage.wellbeingHeading}
        </h2>
        <div
          className={css({
            display: "grid",
            gap: "5",
            gridTemplateColumns: { base: "1fr", md: "repeat(2, 1fr)" },
          })}
        >
          {parentsHubPage.wellbeingAgencies.map((agency) => (
            <Card key={agency.id}>
              <CardTitle>{agency.title}</CardTitle>
              <CardBody>{agency.description}</CardBody>
              <LinkButton
                href={agency.href}
                variant="outline"
                size="sm"
                external
              >
                Visit website
              </LinkButton>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <Card>
          <CardTitle>{parentsHubPage.soapHeading}</CardTitle>
          <CardBody>{parentsHubPage.soap.description}</CardBody>
          <div
            className={css({
              display: "flex",
              flexWrap: "wrap",
              gap: "3",
            })}
          >
            <LinkButton
              href={parentsHubPage.soap.website}
              variant="solid"
              size="sm"
              external
            >
              Visit SOAP website
            </LinkButton>
            <LinkButton
              href={parentsHubPage.soap.emailHref}
              variant="outline"
              size="sm"
            >
              Email {parentsHubPage.soap.email}
            </LinkButton>
            <LinkButton
              href={parentsHubPage.soap.twitterHref}
              variant="subtle"
              size="sm"
              external
            >
              Twitter {parentsHubPage.soap.twitterHandle}
            </LinkButton>
          </div>
        </Card>
      </Section>
    </PageShell>
  );
}
