import "server-only";

import type { CalendarEventLike } from "@/lib/calendar/dates";
import { isCiBuildPlaceholderDb } from "@/lib/env-values";
import { getPayloadClient } from "@/lib/server/payload";
import type { HeroCarouselSlide } from "@/lib/content/placeholders";
import type { Class, Event, HeroSlide, Notice } from "@/payload-types";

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

async function withCmsFallback<T>(
  label: string,
  fallback: T,
  run: () => Promise<T>,
): Promise<T> {
  // Skip opening a socket when CI/build injected placeholder DB URLs.
  if (isCiBuildPlaceholderDb()) {
    return fallback;
  }

  try {
    return await run();
  } catch (error) {
    // `next build` may still import/collect routes without a live DB.
    if (
      process.env.CI === "true" ||
      process.env.NEXT_PHASE === "phase-production-build"
    ) {
      console.warn(`[cms] ${label} unavailable during build:`, error);
      return fallback;
    }
    throw error;
  }
}

export async function getShownHeroSlides(): Promise<HeroCarouselSlide[]> {
  return withCmsFallback("getShownHeroSlides", [], async () => {
    const payload = await getPayloadClient();
    const result = await payload.find({
      collection: "hero-slides",
      depth: 0,
      limit: 100,
      sort: "sortOrder",
      overrideAccess: true,
      where: {
        and: [
          { visibility: { equals: "show" } },
          { approvedForPublic: { equals: true } },
        ],
      },
    });

    return result.docs.flatMap((doc) => {
      const slide = toHeroSlide(doc);
      return slide ? [slide] : [];
    });
  });
}

function toHeroSlide(doc: HeroSlide): HeroCarouselSlide | null {
  if (!doc.url || !doc.alt) return null;
  return {
    id: String(doc.id),
    src: doc.url,
    alt: doc.alt,
    caption: doc.caption?.trim() || doc.alt,
    fit: "contain",
  };
}

export async function getAllClasses(): Promise<Class[]> {
  return withCmsFallback("getAllClasses", [], async () => {
    const payload = await getPayloadClient();
    const result = await payload.find({
      collection: "classes",
      depth: 0,
      limit: 50,
      sort: "sortOrder",
      overrideAccess: true,
    });
    return result.docs;
  });
}

export async function getClassBySlug(slug: string): Promise<Class | null> {
  return withCmsFallback("getClassBySlug", null, async () => {
    const payload = await getPayloadClient();
    const result = await payload.find({
      collection: "classes",
      where: { slug: { equals: slug } },
      depth: 0,
      limit: 1,
      overrideAccess: true,
    });
    return result.docs[0] ?? null;
  });
}

export async function getAllEvents(): Promise<CalendarEventLike[]> {
  return withCmsFallback("getAllEvents", [], async () => {
    const payload = await getPayloadClient();
    const result = await payload.find({
      collection: "events",
      depth: 1,
      limit: 500,
      overrideAccess: true,
    });
    return result.docs.map(toCalendarEvent);
  });
}

export async function getNoticesForClass(slug: string): Promise<Notice[]> {
  return withCmsFallback("getNoticesForClass", [], async () => {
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
  });
}
