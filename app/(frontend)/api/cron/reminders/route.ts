import { readValidatedEnv } from "@/lib/env-values";
import { getPayloadClient } from "@/lib/server/payload";
import { sendEveningReminders } from "@/lib/server/push";

export async function GET(request: Request) {
  const env = readValidatedEnv();
  if (!env.CRON_SECRET) {
    return Response.json({ error: "Cron not configured" }, { status: 503 });
  }

  const auth = request.headers.get("authorization");
  if (auth !== `Bearer ${env.CRON_SECRET}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = await getPayloadClient();
  const result = await sendEveningReminders(payload);
  return Response.json({ ok: true, ...result });
}
