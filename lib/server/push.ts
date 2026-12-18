import "server-only";

import type { Notice } from "@/payload-types";
import type { Payload, PayloadRequest } from "payload";
import webpush from "web-push";

import { hasVapidConfig, readValidatedEnv } from "@/lib/env-values";
import {
  expandEvents,
  forClass,
  todayYmdLondon,
  addDaysYmd,
} from "@/lib/calendar/dates";
import { toCalendarEvent } from "@/lib/server/cms";

type PushSubDoc = {
  id: string | number;
  endpoint: string;
  p256dh: string;
  auth: string;
  classes: unknown;
};

function classSlugList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string");
}

function configureWebPush(): boolean {
  const env = readValidatedEnv();
  if (!hasVapidConfig(env)) return false;
  webpush.setVapidDetails(
    env.VAPID_SUBJECT,
    env.NEXT_PUBLIC_VAPID_PUBLIC_KEY,
    env.VAPID_PRIVATE_KEY,
  );
  return true;
}

async function listSubscriptions(
  payload: Payload,
  req?: PayloadRequest,
): Promise<PushSubDoc[]> {
  const result = await payload.find({
    collection: "push-subscriptions",
    depth: 0,
    limit: 1000,
    overrideAccess: true,
    req,
  });
  return result.docs as PushSubDoc[];
}

async function sendToSubscription(
  payload: Payload,
  sub: PushSubDoc,
  data: { title: string; body: string; url: string; tag: string },
  req?: PayloadRequest,
): Promise<"sent" | "gone"> {
  try {
    await webpush.sendNotification(
      {
        endpoint: sub.endpoint,
        keys: { p256dh: sub.p256dh, auth: sub.auth },
      },
      JSON.stringify(data),
    );
    return "sent";
  } catch (error) {
    const statusCode =
      error && typeof error === "object" && "statusCode" in error
        ? Number((error as { statusCode: number }).statusCode)
        : 0;
    if (statusCode === 404 || statusCode === 410) {
      await payload.delete({
        collection: "push-subscriptions",
        id: sub.id,
        overrideAccess: true,
        req,
      });
      return "gone";
    }
    throw error;
  }
}

function classIdFromRelation(item: unknown): number | null {
  if (typeof item === "number" && Number.isFinite(item)) return item;
  if (typeof item === "string" && /^\d+$/.test(item)) return Number(item);
  return null;
}

/** Admin saves use depth 0, so class relations arrive as ids. */
async function noticeTargetSlugs(
  payload: Payload,
  notice: Notice,
  req?: PayloadRequest,
): Promise<string[] | "all"> {
  if (notice.isWholeSchool) return "all";
  if (!notice.classes || !Array.isArray(notice.classes)) return [];

  const slugs: string[] = [];
  const ids: number[] = [];

  for (const item of notice.classes) {
    const id = classIdFromRelation(item);
    if (id != null) {
      ids.push(id);
      continue;
    }
    if (item && typeof item === "object" && "slug" in item && item.slug) {
      slugs.push(item.slug);
    }
  }

  if (ids.length > 0) {
    const found = await payload.find({
      collection: "classes",
      depth: 0,
      limit: ids.length,
      overrideAccess: true,
      req,
      where: { id: { in: ids } },
    });
    for (const doc of found.docs) {
      if (doc.slug) slugs.push(doc.slug);
    }
  }

  return [...new Set(slugs)];
}

export async function sendNoticePush(
  payload: Payload,
  notice: Notice,
  req?: PayloadRequest,
): Promise<void> {
  if (!configureWebPush()) {
    payload.logger.warn({
      msg: "VAPID not configured — skipping notice push",
      noticeId: notice.id,
    });
    return;
  }
  if (!notice.sendPush || notice.pushSentAt) return;

  const targets = await noticeTargetSlugs(payload, notice, req);
  const subs = await listSubscriptions(payload, req);
  const matching = subs.filter((sub) => {
    const followed = classSlugList(sub.classes);
    if (targets === "all") return followed.length > 0;
    return targets.some((slug) => followed.includes(slug));
  });

  if (matching.length === 0) {
    payload.logger.warn({
      msg: "Notice push matched no subscriptions",
      noticeId: notice.id,
      targets,
    });
    return;
  }

  const primarySlug = targets === "all" ? "classes" : (targets[0] ?? "classes");
  const url =
    targets === "all" || targets.length !== 1
      ? "/classes"
      : `/classes/${primarySlug}`;

  const payloadBody = {
    title: notice.urgent ? `Urgent: ${notice.title}` : notice.title,
    body: notice.body.slice(0, 140),
    url,
    tag: `notice-${notice.id}`,
  };

  let accepted = 0;
  for (const sub of matching) {
    const result = await sendToSubscription(payload, sub, payloadBody, req);
    if (result === "sent") accepted += 1;
  }

  if (accepted === 0) {
    payload.logger.warn({
      msg: "Notice push was not accepted by any subscription",
      noticeId: notice.id,
      targets,
    });
    return;
  }

  await payload.update({
    collection: "notices",
    id: notice.id,
    data: { pushSentAt: new Date().toISOString() },
    overrideAccess: true,
    context: { skipPush: true },
    req,
  });
}

export async function sendEveningReminders(payload: Payload): Promise<{
  sent: number;
  tomorrow: string;
}> {
  if (!configureWebPush()) {
    return { sent: 0, tomorrow: "" };
  }

  const tomorrow = addDaysYmd(todayYmdLondon(), 1);
  const eventsResult = await payload.find({
    collection: "events",
    depth: 1,
    limit: 500,
    overrideAccess: true,
    where: { reminder: { equals: true } },
  });
  const events = eventsResult.docs.map(toCalendarEvent);
  const classesResult = await payload.find({
    collection: "classes",
    depth: 0,
    limit: 50,
    overrideAccess: true,
  });

  const subs = await listSubscriptions(payload);
  let sent = 0;

  for (const sub of subs) {
    const followed = classSlugList(sub.classes);
    if (followed.length === 0) continue;

    const lines: string[] = [];
    for (const slug of followed) {
      const classDoc = classesResult.docs.find((c) => c.slug === slug);
      const classEvents = forClass(events, slug);
      const occ = expandEvents(classEvents, tomorrow, tomorrow);
      for (const item of occ) {
        const name = classDoc?.name ?? slug;
        lines.push(`${name}: ${item.event.title}`);
      }
    }

    if (lines.length === 0) continue;

    const unique = [...new Set(lines)].slice(0, 5);
    const result = await sendToSubscription(payload, sub, {
      title: "Tomorrow at Albert Primary",
      body: unique.join(" · "),
      url: followed.length === 1 ? `/classes/${followed[0]}` : "/calendar",
      tag: `reminder-${tomorrow}`,
    });
    if (result === "sent") sent += 1;
  }

  return { sent, tomorrow };
}
