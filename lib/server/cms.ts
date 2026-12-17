import "server-only";

import type { CalendarEventLike } from "@/lib/calendar/dates";
import { getPayloadClient } from "@/lib/server/payload";
import type { Class, Event, Notice } from "@/payload-types";

function classSlugsFromRelation(
  classes: Event["classes"] | Notice["classes"],
): string[] {
  if (!classes || !Array.isArray(classes)) return [];
  return classes
    .map((item) => {
      if (typeof item === "string" || typeof item === "number") return null;
      return item.slug ?? null;
    })
    .filter((slug): slug is string => Boolean(slug));
}

export function toCalendarEvent(event: Event): CalendarEventLike {
  return {
    id: event.id,
    title: event.title,
    type: event.type,
    date: event.date,
    time: event.time,
    repeatWeekly: event.repeatWeekly,
    repeatWeekday: event.repeatWeekday,
    repeatUntil: event.repeatUntil,
    reminder: event.reminder,
    note: event.note,
    isWholeSchool: event.isWholeSchool,
    classSlugs: classSlugsFromRelation(event.classes),
  };
}

export async function getAllClasses(): Promise<Class[]> {
  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: "classes",
    depth: 0,
    limit: 50,
    sort: "sortOrder",
    overrideAccess: true,
  });
  return result.docs;
}

export async function getClassBySlug(slug: string): Promise<Class | null> {
  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: "classes",
    where: { slug: { equals: slug } },
    depth: 0,
    limit: 1,
    overrideAccess: true,
  });
  return result.docs[0] ?? null;
}

export async function getAllEvents(): Promise<CalendarEventLike[]> {
  const payload = await getPayloadClient();
  const result = await payload.find({
    collection: "events",
    depth: 1,
    limit: 500,
    overrideAccess: true,
  });
  return result.docs.map(toCalendarEvent);
}

export async function getNoticesForClass(slug: string): Promise<Notice[]> {
  const payload = await getPayloadClient();
  const schoolClass = await getClassBySlug(slug);
  if (!schoolClass) return [];

  const result = await payload.find({
    collection: "notices",
    depth: 1,
    limit: 50,
    sort: "-updatedAt",
    overrideAccess: true,
    where: {
      or: [
        { isWholeSchool: { equals: true } },
        { classes: { contains: schoolClass.id } },
      ],
    },
  });
  return result.docs;
}
