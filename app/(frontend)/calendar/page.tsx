import Link from "next/link";

import { CalendarFilter } from "@/components/calendar/CalendarFilter";
import { Container } from "@/components/layout/Container";
import { PageShell } from "@/components/layout/PageShell";
import { LinkButton } from "@/components/ui/LinkButton";
import {
  expandEvents,
  forClass,
  groupOccurrencesByWeek,
  ROUTINE_TYPES,
  todayYmdLondon,
  addDaysYmd,
} from "@/lib/calendar/dates";
import { getAllClasses, getAllEvents } from "@/lib/server/cms";
import { css } from "@/styled-system/css";

export const instant = false;

type Props = {
  searchParams: Promise<{ class?: string }>;
};

export default async function CalendarPage({ searchParams }: Props) {
  const { class: classSlug } = await searchParams;
  const classes = await getAllClasses();
  const selected =
    classSlug && classes.some((item) => item.slug === classSlug)
      ? classSlug
      : null;

  const allEvents = await getAllEvents();
  const scoped = selected ? forClass(allEvents, selected) : allEvents;
  const filtered = selected
    ? scoped
    : scoped.filter(
        (event) => !(event.repeatWeekly && ROUTINE_TYPES.has(event.type)),
      );

  const today = todayYmdLondon();
  const from = addDaysYmd(today, -7);
  const to = addDaysYmd(today, 60);
  const occurrences = expandEvents(filtered, from, to);
  const weeks = groupOccurrencesByWeek(occurrences);
  const selectedClass = classes.find((item) => item.slug === selected);

  return (
    <PageShell
      title="School calendar"
      subtitle="Filter by class, then add a class calendar to your phone or open a class page for notifications."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Calendar" }]}
    >
      <Container className={css({ py: { base: "8", md: "12" } })}>
        <CalendarFilter
          classes={classes.map((item) => ({
            slug: item.slug,
            name: item.name,
            colour: item.colour,
          }))}
          selected={selected}
        />

        {selectedClass ? (
          <div className={css({ mb: "6" })}>
            <LinkButton
              href={`/api/calendar/${selectedClass.slug}`}
              variant="solid"
              external
            >
              Add {selectedClass.name} to my calendar
            </LinkButton>
            <p
              className={css({ mt: "3", color: "muted", fontSize: "0.95rem" })}
            >
              Or open the{" "}
              <Link
                href={`/classes/${selectedClass.slug}`}
                className={css({ color: "brand", fontWeight: "700" })}
              >
                {selectedClass.name} class page
              </Link>{" "}
              for webcal subscribe and push notifications.
            </p>
          </div>
        ) : (
          <p className={css({ mb: "6", color: "muted" })}>
            Showing whole-school highlights (weekly PE / swimming / library
            routines are hidden until you pick a class).
          </p>
        )}

        {weeks.length === 0 ? (
          <p className={css({ color: "muted" })}>
            No events in this range yet.
          </p>
        ) : (
          <div className={css({ display: "grid", gap: "8" })}>
            {weeks.map((week) => (
              <section key={week.weekStart}>
                <h2
                  className={css({
                    m: 0,
                    mb: "3",
                    fontFamily: "display",
                    fontSize: "1.5rem",
                    color: "brand",
                  })}
                >
                  Week beginning {formatDisplayDate(week.weekStart)}
                </h2>
                <ul
                  className={css({
                    listStyle: "none",
                    m: 0,
                    p: 0,
                    display: "grid",
                    gap: "2",
                  })}
                >
                  {week.items.map((item) => (
                    <li
                      key={`${item.event.id}-${item.date}`}
                      className={css({
                        display: "grid",
                        gap: "1",
                        py: "3",
                        px: item.date === today ? "3" : "0",
                        bg: item.date === today ? "surface.muted" : undefined,
                        borderBottomWidth: "1px",
                        borderBottomStyle: "solid",
                        borderBottomColor: "border",
                      })}
                    >
                      <div
                        className={css({
                          display: "flex",
                          flexWrap: "wrap",
                          gap: "3",
                          alignItems: "baseline",
                        })}
                      >
                        <strong>{formatDisplayDate(item.date)}</strong>
                        <span
                          className={css({
                            fontSize: "0.75rem",
                            fontWeight: "800",
                            textTransform: "uppercase",
                            color: "brand",
                          })}
                        >
                          {item.event.type}
                        </span>
                        <span>
                          {item.event.title}
                          {item.event.time ? ` · ${item.event.time}` : null}
                        </span>
                      </div>
                      {item.event.classSlugs &&
                      item.event.classSlugs.length > 0 &&
                      !item.event.isWholeSchool ? (
                        <p
                          className={css({
                            m: 0,
                            fontSize: "0.9rem",
                            color: "muted",
                          })}
                        >
                          {item.event.classSlugs.map((slug, index) => {
                            const name =
                              classes.find((c) => c.slug === slug)?.name ??
                              slug;
                            return (
                              <span key={slug}>
                                {index > 0 ? ", " : null}
                                <Link
                                  href={`/classes/${slug}`}
                                  className={css({
                                    color: "brand",
                                    fontWeight: "700",
                                  })}
                                >
                                  {name}
                                </Link>
                              </span>
                            );
                          })}
                        </p>
                      ) : item.event.isWholeSchool ? (
                        <p
                          className={css({
                            m: 0,
                            fontSize: "0.9rem",
                            color: "muted",
                          })}
                        >
                          Whole school
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
      </Container>
    </PageShell>
  );
}

function formatDisplayDate(ymd: string): string {
  const [y, m, d] = ymd.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}
