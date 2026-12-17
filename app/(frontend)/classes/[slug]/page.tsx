import { notFound } from "next/navigation";

import { CalendarSubscribe } from "@/components/classes/CalendarSubscribe";
import { FollowClassButton } from "@/components/classes/FollowClassButton";
import { InstallAppButton } from "@/components/pwa/InstallAppButton";
import { Container } from "@/components/layout/Container";
import { PageShell } from "@/components/layout/PageShell";
import {
  expandEvents,
  forClass,
  ROUTINE_TYPES,
  todayYmdLondon,
  addDaysYmd,
  weekStartMonday,
} from "@/lib/calendar/dates";
import { readValidatedEnv } from "@/lib/env-values";
import {
  getAllEvents,
  getClassBySlug,
  getNoticesForClass,
} from "@/lib/server/cms";
import { css } from "@/styled-system/css";

export const instant = false;

type Props = { params: Promise<{ slug: string }> };

export default async function ClassPage({ params }: Props) {
  const { slug } = await params;
  const schoolClass = await getClassBySlug(slug);
  if (!schoolClass) notFound();

  const env = readValidatedEnv();
  const allEvents = forClass(await getAllEvents(), slug);
  const today = todayYmdLondon();
  const weekEnd = addDaysYmd(weekStartMonday(today), 6);
  const rangeEnd = addDaysYmd(today, 45);

  const thisWeek = expandEvents(allEvents, weekStartMonday(today), weekEnd);
  const upcoming = expandEvents(allEvents, today, rangeEnd).slice(0, 12);
  const weeklyRoutines = allEvents.filter(
    (event) => event.repeatWeekly && ROUTINE_TYPES.has(event.type),
  );
  const notices = await getNoticesForClass(slug);

  return (
    <PageShell
      title={schoolClass.name}
      subtitle={`${schoolClass.teacher} · Class updates, calendar and optional notifications.`}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Classes", href: "/classes" },
        { label: schoolClass.name },
      ]}
    >
      <Container
        className={css({
          py: { base: "8", md: "12" },
          display: "flex",
          flexDirection: "column",
          gap: "10",
        })}
      >
        <section
          className={css({
            display: "flex",
            flexDirection: "column",
            gap: "4",
          })}
        >
          <h2
            className={css({
              m: 0,
              fontFamily: "display",
              fontSize: "1.75rem",
              color: "brand",
            })}
          >
            Stay up to date
          </h2>
          <div
            className={css({
              display: "flex",
              flexWrap: "wrap",
              gap: "4",
              alignItems: "flex-start",
            })}
          >
            <CalendarSubscribe slug={slug} className={schoolClass.name} />
            <FollowClassButton
              slug={slug}
              className={schoolClass.name}
              vapidPublicKey={env.NEXT_PUBLIC_VAPID_PUBLIC_KEY}
            />
            <InstallAppButton />
          </div>
        </section>

        <section>
          <h2
            className={css({
              m: 0,
              mb: "4",
              fontFamily: "display",
              fontSize: "1.75rem",
              color: "brand",
            })}
          >
            Weekly routines
          </h2>
          {weeklyRoutines.length === 0 ? (
            <p className={css({ color: "muted" })}>
              No weekly routines set yet.
            </p>
          ) : (
            <ul className={css({ m: 0, pl: "5", display: "grid", gap: "2" })}>
              {weeklyRoutines.map((event) => (
                <li key={String(event.id)}>
                  <strong>{event.title}</strong>
                  {event.time ? ` · ${event.time}` : null}
                  {event.note ? ` — ${event.note}` : null}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section>
          <h2
            className={css({
              m: 0,
              mb: "4",
              fontFamily: "display",
              fontSize: "1.75rem",
              color: "brand",
            })}
          >
            This week at a glance
          </h2>
          <OccurrenceList
            items={thisWeek}
            today={today}
            empty="Nothing scheduled this week."
          />
        </section>

        <section>
          <h2
            className={css({
              m: 0,
              mb: "4",
              fontFamily: "display",
              fontSize: "1.75rem",
              color: "brand",
            })}
          >
            Upcoming
          </h2>
          <OccurrenceList
            items={upcoming}
            today={today}
            empty="No upcoming dates."
          />
        </section>

        <section>
          <h2
            className={css({
              m: 0,
              mb: "4",
              fontFamily: "display",
              fontSize: "1.75rem",
              color: "brand",
            })}
          >
            Notices
          </h2>
          {notices.length === 0 ? (
            <p className={css({ color: "muted" })}>No notices yet.</p>
          ) : (
            <ul
              className={css({
                listStyle: "none",
                m: 0,
                p: 0,
                display: "grid",
                gap: "4",
              })}
            >
              {notices.map((notice) => (
                <li
                  key={notice.id}
                  className={css({
                    borderLeftWidth: "4px",
                    borderLeftStyle: "solid",
                    borderLeftColor: notice.urgent ? "nav6" : "brand",
                    pl: "4",
                    py: "1",
                  })}
                >
                  <p
                    className={css({
                      m: 0,
                      fontWeight: "800",
                      color: notice.urgent ? "nav6" : "fg",
                    })}
                  >
                    {notice.urgent ? "Urgent: " : null}
                    {notice.title}
                  </p>
                  <p className={css({ mt: "2", mb: 0, color: "muted" })}>
                    {notice.body}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </Container>
    </PageShell>
  );
}

function OccurrenceList({
  items,
  today,
  empty,
}: {
  items: {
    date: string;
    event: {
      id: string | number;
      title: string;
      type: string;
      time?: string | null;
    };
  }[];
  today: string;
  empty: string;
}) {
  if (items.length === 0) {
    return <p className={css({ color: "muted" })}>{empty}</p>;
  }
  return (
    <ul
      className={css({
        listStyle: "none",
        m: 0,
        p: 0,
        display: "grid",
        gap: "3",
      })}
    >
      {items.map((item) => (
        <li
          key={`${item.event.id}-${item.date}`}
          className={css({
            display: "flex",
            flexWrap: "wrap",
            gap: "3",
            alignItems: "baseline",
            py: "2",
            borderBottomWidth: "1px",
            borderBottomStyle: "solid",
            borderBottomColor: "border",
            bg: item.date === today ? "surface.muted" : undefined,
            px: item.date === today ? "3" : undefined,
          })}
        >
          <span className={css({ fontWeight: "700", minW: "7rem" })}>
            {formatDisplayDate(item.date)}
          </span>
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
        </li>
      ))}
    </ul>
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
