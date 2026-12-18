"use client";

import { useSyncExternalStore } from "react";

import { LinkButton } from "@/components/ui/LinkButton";
import { calendarFeedUrl, subscribeHref } from "@/lib/calendar/subscribe-url";
import { css } from "@/styled-system/css";
import { button } from "@/styled-system/recipes";

type Props = {
  slug: string;
  className: string;
};

const subscribeToNothing = () => () => {};

export function CalendarSubscribe({ slug, className }: Props) {
  const subscribeTo = useSyncExternalStore(
    subscribeToNothing,
    () => subscribeHref(window.location, navigator.userAgent, slug),
    () => `webcal://localhost/api/calendar/${encodeURIComponent(slug)}`,
  );
  const downloadHref = useSyncExternalStore(
    subscribeToNothing,
    () => calendarFeedUrl(window.location, slug),
    () => `/api/calendar/${encodeURIComponent(slug)}`,
  );

  return (
    <div
      className={css({
        display: "flex",
        flexWrap: "wrap",
        gap: "3",
        alignItems: "center",
      })}
    >
      <a
        href={subscribeTo}
        className={[
          button({ variant: "solid", size: "md" }),
          css({ textDecoration: "none" }),
        ].join(" ")}
        onClick={(event) => {
          // Refresh the href in the gesture so a click before hydration still
          // opens the subscribe URL for this device. Do not preventDefault:
          // Chrome only hands intent: to the calendar app from the link
          // navigation itself. Leave the control enabled for the next tap.
          event.currentTarget.href = subscribeHref(
            window.location,
            navigator.userAgent,
            slug,
          );
        }}
      >
        Add {className} to my calendar
      </a>
      <LinkButton
        href={downloadHref}
        variant="outline"
        size="md"
        external
        className={css({ textDecoration: "none" })}
      >
        Download .ics
      </LinkButton>
    </div>
  );
}
