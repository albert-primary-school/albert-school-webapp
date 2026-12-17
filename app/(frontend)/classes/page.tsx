import Link from "next/link";

import { InstallAppButton } from "@/components/pwa/InstallAppButton";
import { Container } from "@/components/layout/Container";
import { PageShell } from "@/components/layout/PageShell";
import { LinkButton } from "@/components/ui/LinkButton";
import { getAllClasses } from "@/lib/server/cms";
import { css } from "@/styled-system/css";

export const instant = false;

export default async function ClassesIndexPage() {
  const classes = await getAllClasses();

  return (
    <PageShell
      title="Classes"
      subtitle="Follow your child’s class for calendar updates and optional phone notifications. No parent account needed."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Classes" }]}
    >
      <Container
        className={css({
          py: { base: "8", md: "12" },
          display: "flex",
          flexDirection: "column",
          gap: "8",
        })}
      >
        <div
          className={css({
            display: "flex",
            flexWrap: "wrap",
            gap: "4",
            alignItems: "center",
            justifyContent: "space-between",
          })}
        >
          <p className={css({ m: 0, color: "muted", maxW: "40rem" })}>
            Install Albert Primary on your home screen, then open a class to
            subscribe to the calendar or turn on notifications.
          </p>
          <InstallAppButton />
        </div>

        <ul
          className={css({
            listStyle: "none",
            m: 0,
            p: 0,
            display: "grid",
            gap: "4",
            gridTemplateColumns: {
              base: "1fr",
              md: "1fr 1fr",
              lg: "1fr 1fr 1fr",
            },
          })}
        >
          {classes.map((schoolClass) => (
            <li key={schoolClass.id}>
              <Link
                href={`/classes/${schoolClass.slug}`}
                className={css({
                  display: "block",
                  p: "5",
                  borderWidth: "3px",
                  borderStyle: "solid",
                  borderColor: schoolClass.colour || "brand",
                  textDecoration: "none",
                  color: "fg",
                  bg: "surface",
                  _hover: { bg: "surface.muted" },
                })}
              >
                <p
                  className={css({
                    m: 0,
                    fontFamily: "display",
                    fontSize: "1.75rem",
                    fontWeight: "700",
                    color: "brand",
                  })}
                >
                  {schoolClass.name}
                </p>
                <p className={css({ mt: "2", mb: 0, color: "muted" })}>
                  {schoolClass.teacher}
                </p>
              </Link>
            </li>
          ))}
        </ul>

        {classes.length === 0 ? (
          <p className={css({ color: "muted" })}>
            Classes have not been seeded yet. Staff can add them in the CMS, or
            run the demo seed script.
          </p>
        ) : null}

        <LinkButton href="/calendar" variant="outline">
          Open school calendar
        </LinkButton>
      </Container>
    </PageShell>
  );
}
