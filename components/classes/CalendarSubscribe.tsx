"use client";

import { useMemo } from "react";

import { LinkButton } from "@/components/ui/LinkButton";
import { css } from "@/styled-system/css";

type Props = {
  slug: string;
  className: string;
};

export function CalendarSubscribe({ slug, className }: Props) {
  const paths = useMemo(() => {
    if (typeof window === "undefined") {
      return {
        webcal: `webcal://localhost/api/calendar/${slug}`,
        https: `/api/calendar/${slug}`,
      };
    }
    const { protocol, host } = window.location;
    const httpsUrl = `${protocol}//${host}/api/calendar/${slug}`;
    const webcalUrl = httpsUrl
      .replace(/^https:/, "webcal:")
      .replace(/^http:/, "webcal:");
    return { webcal: webcalUrl, https: httpsUrl };
  }, [slug]);

  return (
    <div
      className={css({
        display: "flex",
        flexWrap: "wrap",
        gap: "3",
        alignItems: "center",
      })}
    >
      <LinkButton href={paths.webcal} variant="solid" size="md" external>
        Add {className} to my calendar
      </LinkButton>
      <LinkButton
        href={paths.https}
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
