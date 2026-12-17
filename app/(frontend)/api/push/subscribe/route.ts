import { z } from "zod";

import { getPayloadClient } from "@/lib/server/payload";

const bodySchema = z.object({
  subscription: z.object({
    endpoint: z.string().url(),
    keys: z.object({
      p256dh: z.string().min(1),
      auth: z.string().min(1),
    }),
  }),
  classes: z.array(z.string().min(1)).min(1).max(12),
});

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return Response.json({ error: "Invalid body" }, { status: 400 });
  }

  const { subscription, classes } = parsed.data;
  const payload = await getPayloadClient();

  const existing = await payload.find({
    collection: "push-subscriptions",
    where: { endpoint: { equals: subscription.endpoint } },
    limit: 1,
    depth: 0,
    overrideAccess: true,
  });

  const data = {
    endpoint: subscription.endpoint,
    p256dh: subscription.keys.p256dh,
    auth: subscription.keys.auth,
    classes,
  };

  if (existing.docs[0]) {
    await payload.update({
      collection: "push-subscriptions",
      id: existing.docs[0].id,
      data,
      overrideAccess: true,
    });
  } else {
    await payload.create({
      collection: "push-subscriptions",
      data,
      overrideAccess: true,
    });
  }

  return Response.json({ ok: true });
}
