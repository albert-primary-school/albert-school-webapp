import { forClass } from "@/lib/calendar/dates";
import { buildClassCalendarIcs } from "@/lib/calendar/ics";
import { getAllEvents, getClassBySlug } from "@/lib/server/cms";

type Params = { params: Promise<{ slug: string }> };

export async function GET(_request: Request, { params }: Params) {
  const { slug } = await params;
  const schoolClass = await getClassBySlug(slug);
  if (!schoolClass) {
    return new Response("Not found", { status: 404 });
  }

  const events = forClass(await getAllEvents(), slug);
  const body = buildClassCalendarIcs({
    className: schoolClass.name,
    classSlug: schoolClass.slug,
    events,
  });

  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `inline; filename="albert-${slug}.ics"`,
      "Cache-Control": "no-store",
    },
  });
}
