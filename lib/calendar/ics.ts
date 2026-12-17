import {
  addDays,
  type CalendarEventLike,
  type Occurrence,
} from "@/lib/calendar/dates";

const WEEKDAY_ICS = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"] as const;

function escapeText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");
}

function foldLine(line: string): string {
  if (line.length <= 75) return line;
  const parts: string[] = [];
  let remaining = line;
  parts.push(remaining.slice(0, 75));
  remaining = remaining.slice(75);
  while (remaining.length > 0) {
    parts.push(` ${remaining.slice(0, 74)}`);
    remaining = remaining.slice(74);
  }
  return parts.join("\r\n");
}

function ymdCompact(ymd: string): string {
  return ymd.slice(0, 10).replaceAll("-", "");
}

function untilCompact(ymd: string): string {
  // UNTIL is end of that day in UTC-ish DATE form for all-day weekly
  return `${ymdCompact(ymd)}T235959Z`;
}

function buildEventLines(
  event: CalendarEventLike,
  className: string,
): string[] {
  const uid = `${event.id}@albertprimary`;
  const lines: string[] = [
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `SUMMARY:${escapeText(event.title)}`,
  ];

  if (event.note) {
    lines.push(`DESCRIPTION:${escapeText(event.note)}`);
  }

  lines.push(`CATEGORIES:${escapeText(event.type)}`);

  const start = event.date.slice(0, 10);
  const time = event.time?.trim();

  if (time && /^\d{2}:\d{2}$/.test(time)) {
    const [hh, mm] = time.split(":");
    const stamp = `${ymdCompact(start)}T${hh}${mm}00`;
    lines.push(`DTSTART;TZID=Europe/London:${stamp}`);
    lines.push("DURATION:PT1H");
  } else {
    lines.push(`DTSTART;VALUE=DATE:${ymdCompact(start)}`);
    lines.push(`DTEND;VALUE=DATE:${ymdCompact(addDays(start, 1))}`);
  }

  if (event.repeatWeekly && event.repeatWeekday != null && event.repeatUntil) {
    const byday = WEEKDAY_ICS[event.repeatWeekday] ?? "MO";
    lines.push(
      `RRULE:FREQ=WEEKLY;BYDAY=${byday};UNTIL=${untilCompact(event.repeatUntil.slice(0, 10))}`,
    );
  }

  if (event.reminder !== false) {
    const trigger = time ? "-PT1H" : "-PT6H";
    lines.push(
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      `DESCRIPTION:${escapeText(`${event.title} (${className})`)}`,
      `TRIGGER:${trigger}`,
      "END:VALARM",
    );
  }

  lines.push("END:VEVENT");
  return lines;
}

/** Build a VCALENDAR 2.0 document for a class feed. */
export function buildClassCalendarIcs(options: {
  className: string;
  classSlug: string;
  events: readonly CalendarEventLike[];
}): string {
  const { className, events } = options;
  const header = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Albert Primary School//Class Calendar//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:Albert Primary – ${className}`,
    "X-WR-TIMEZONE:Europe/London",
    "REFRESH-INTERVAL;VALUE=DURATION:PT6H",
    "X-PUBLISHED-TTL:PT6H",
  ];

  const body = events.flatMap((event) => buildEventLines(event, className));
  const all = [...header, ...body, "END:VCALENDAR"];
  return `${all.map(foldLine).join("\r\n")}\r\n`;
}

/** Optional helper if callers expand first — currently unused but handy for tests. */
export function occurrencesToDebugList(items: readonly Occurrence[]): string {
  return items.map((o) => `${o.date} ${o.event.title}`).join("\n");
}
