export type CalendarEventLike = {
  id: string | number;
  title: string;
  type: string;
  date: string;
  time?: string | null;
  repeatWeekly?: boolean | null;
  repeatWeekday?: number | null;
  repeatUntil?: string | null;
  reminder?: boolean | null;
  note?: string | null;
  isWholeSchool?: boolean | null;
  /** Resolved class slugs for filtering. */
  classSlugs?: string[];
};

export type Occurrence = {
  event: CalendarEventLike;
  date: string; // YYYY-MM-DD
};

const DAY_MS = 24 * 60 * 60 * 1000;

/** Parse YYYY-MM-DD as a UTC noon date to avoid DST edge flips. */
export function parseYmd(ymd: string): Date {
  const [y, m, d] = ymd.slice(0, 10).split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
}

export function formatYmd(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function addDays(ymd: string, days: number): string {
  const date = parseYmd(ymd);
  date.setUTCDate(date.getUTCDate() + days);
  return formatYmd(date);
}

/** Align to the next (or same) weekday; 0=Sun … 6=Sat (UTC). */
export function alignToWeekday(ymd: string, weekday: number): string {
  const date = parseYmd(ymd);
  const current = date.getUTCDay();
  const delta = (weekday - current + 7) % 7;
  return addDays(ymd, delta);
}

export function forClass<T extends CalendarEventLike>(
  events: readonly T[],
  slug: string,
): T[] {
  return events.filter(
    (event) => event.isWholeSchool || (event.classSlugs ?? []).includes(slug),
  );
}

export function expandEvents(
  events: readonly CalendarEventLike[],
  fromDate: string,
  toDate: string,
): Occurrence[] {
  const from = fromDate.slice(0, 10);
  const to = toDate.slice(0, 10);
  const occurrences: Occurrence[] = [];

  for (const event of events) {
    const start = event.date.slice(0, 10);

    if (!event.repeatWeekly) {
      if (start >= from && start <= to) {
        occurrences.push({ event, date: start });
      }
      continue;
    }

    const weekday = event.repeatWeekday;
    const untilRaw = event.repeatUntil?.slice(0, 10);
    if (weekday == null || weekday < 0 || weekday > 6 || !untilRaw) {
      continue;
    }

    const rangeStart = start > from ? start : from;
    const rangeEnd = untilRaw < to ? untilRaw : to;
    if (rangeStart > rangeEnd) continue;

    let cursor = alignToWeekday(rangeStart, weekday);
    // If align jumped before event.start, step forward a week.
    if (cursor < start) {
      cursor = addDays(cursor, 7);
    }

    while (cursor <= rangeEnd) {
      if (cursor >= from && cursor <= to && cursor >= start) {
        occurrences.push({ event, date: cursor });
      }
      cursor = addDays(cursor, 7);
      // Safety against infinite loops
      if (occurrences.length > 5000) break;
    }
  }

  occurrences.sort((a, b) => {
    if (a.date !== b.date) return a.date < b.date ? -1 : 1;
    const at = a.event.time ?? "";
    const bt = b.event.time ?? "";
    if (at !== bt) return at < bt ? -1 : 1;
    return String(a.event.title).localeCompare(String(b.event.title));
  });

  return occurrences;
}

export const ROUTINE_TYPES = new Set(["pe", "swimming", "library"]);

export function weekStartMonday(ymd: string): string {
  const date = parseYmd(ymd);
  const day = date.getUTCDay(); // 0 Sun
  const delta = day === 0 ? -6 : 1 - day;
  date.setUTCDate(date.getUTCDate() + delta);
  return formatYmd(date);
}

export function groupOccurrencesByWeek(
  occurrences: readonly Occurrence[],
): { weekStart: string; items: Occurrence[] }[] {
  const map = new Map<string, Occurrence[]>();
  for (const item of occurrences) {
    const key = weekStartMonday(item.date);
    const list = map.get(key) ?? [];
    list.push(item);
    map.set(key, list);
  }
  return [...map.entries()]
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .map(([weekStart, items]) => ({ weekStart, items }));
}

export function todayYmdLondon(now = new Date()): string {
  // en-CA gives YYYY-MM-DD
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function addDaysYmd(ymd: string, days: number): string {
  return addDays(ymd, days);
}

// Silence unused in case tree-shaken elsewhere
void DAY_MS;
