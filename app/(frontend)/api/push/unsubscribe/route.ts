import { z } from "zod";

import { getPayloadClient } from "@/lib/server/payload";

const bodySchema = z.object({
  endpoint: z.string().url(),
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

  const payload = await getPayloadClient();
  const existing = await payload.find({
    collection: "push-subscriptions",
    where: { endpoint: { equals: parsed.data.endpoint } },
    limit: 1,
    depth: 0,
    overrideAccess: true,
  });

  if (existing.docs[0]) {
    await payload.delete({
      collection: "push-subscriptions",
      id: existing.docs[0].id,
      overrideAccess: true,
    });
  }

  return Response.json({ ok: true });
}
