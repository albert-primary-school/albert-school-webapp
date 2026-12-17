/**
 * Seed classes + demo events/notices for the headteacher demo.
 * Usage: node --env-file=.env.local scripts/seed-demo.mjs
 */
import { config as loadEnv } from "dotenv";
import { getPayload } from "payload";

loadEnv({ path: ".env.local" });

const { default: payloadConfig } = await import("../payload.config.ts");

function ymdLondon(date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

function addDaysYmd(ymd, days) {
  const [y, m, d] = ymd.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d, 12));
  date.setUTCDate(date.getUTCDate() + days);
  const yy = date.getUTCFullYear();
  const mm = String(date.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(date.getUTCDate()).padStart(2, "0");
  return `${yy}-${mm}-${dd}`;
}

const CLASS_SEED = [
  {
    slug: "nursery",
    name: "Nursery",
    teacher: "Mrs Evans",
    colour: "#2a7800",
    sortOrder: 10,
  },
  {
    slug: "reception",
    name: "Reception",
    teacher: "Miss Morgan",
    colour: "#128038",
    sortOrder: 20,
  },
  {
    slug: "year-1",
    name: "Year 1",
    teacher: "Mrs Patel",
    colour: "#f36c21",
    sortOrder: 30,
  },
  {
    slug: "year-2",
    name: "Year 2",
    teacher: "Mr Davies",
    colour: "#ffb703",
    sortOrder: 40,
  },
  {
    slug: "year-3",
    name: "Year 3",
    teacher: "Miss Hughes",
    colour: "#2d7a4f",
    sortOrder: 50,
  },
  {
    slug: "year-4",
    name: "Year 4",
    teacher: "Mr Owen",
    colour: "#0f5c2c",
    sortOrder: 60,
  },
  {
    slug: "year-5",
    name: "Year 5",
    teacher: "Mrs Khan",
    colour: "#ea0035",
    sortOrder: 70,
  },
  {
    slug: "year-6",
    name: "Year 6",
    teacher: "Mr Price",
    colour: "#128038",
    sortOrder: 80,
  },
];

const payload = await getPayload({ config: payloadConfig });

const classIds = {};
for (const item of CLASS_SEED) {
  const existing = await payload.find({
    collection: "classes",
    where: { slug: { equals: item.slug } },
    limit: 1,
    overrideAccess: true,
  });
  if (existing.docs[0]) {
    classIds[item.slug] = existing.docs[0].id;
    console.log(`class exists: ${item.slug}`);
  } else {
    const created = await payload.create({
      collection: "classes",
      data: item,
      overrideAccess: true,
    });
    classIds[item.slug] = created.id;
    console.log(`class created: ${item.slug}`);
  }
}

const today = ymdLondon();
const tomorrow = addDaysYmd(today, 1);
const nextWeek = addDaysYmd(today, 7);
const termEnd = addDaysYmd(today, 90);
const weekdayTomorrow = new Date(`${tomorrow}T12:00:00Z`).getUTCDay();

const demoEvents = [
  {
    title: "Headteacher demo — whole-school assembly",
    type: "assembly",
    isWholeSchool: true,
    classes: [],
    date: tomorrow,
    time: "09:15",
    reminder: true,
    note: "Demo event for tomorrow — safe to delete after the meeting.",
  },
  {
    title: "Year 3 library visit",
    type: "library",
    isWholeSchool: false,
    classes: [classIds["year-3"]],
    date: tomorrow,
    time: "11:00",
    reminder: true,
    note: "Demo class event for tomorrow.",
  },
  {
    title: "PE day – come in PE kit",
    type: "pe",
    isWholeSchool: false,
    classes: [classIds["year-3"]],
    date: today,
    repeatWeekly: true,
    repeatWeekday: weekdayTomorrow,
    repeatUntil: termEnd,
    reminder: true,
  },
  {
    title: "Non-uniform day (fundraising)",
    type: "non-uniform",
    isWholeSchool: true,
    classes: [],
    date: nextWeek,
    reminder: true,
  },
];

for (const event of demoEvents) {
  const existing = await payload.find({
    collection: "events",
    where: { title: { equals: event.title } },
    limit: 1,
    overrideAccess: true,
  });
  if (existing.docs[0]) {
    await payload.update({
      collection: "events",
      id: existing.docs[0].id,
      data: event,
      overrideAccess: true,
    });
    console.log(`event updated: ${event.title}`);
  } else {
    await payload.create({
      collection: "events",
      data: event,
      overrideAccess: true,
    });
    console.log(`event created: ${event.title}`);
  }
}

const noticeTitle = "Demo push notice — tomorrow's visit reminder";
const noticeExisting = await payload.find({
  collection: "notices",
  where: { title: { equals: noticeTitle } },
  limit: 1,
  overrideAccess: true,
});

const noticeData = {
  title: noticeTitle,
  body: "This is a demo notice for the headteacher meeting. Open Year 3, tap Get notifications, then publish/re-save this notice with Send push to test the phone alert.",
  isWholeSchool: false,
  classes: [classIds["year-3"]],
  urgent: true,
  sendPush: false,
  pushSentAt: null,
};

if (noticeExisting.docs[0]) {
  await payload.update({
    collection: "notices",
    id: noticeExisting.docs[0].id,
    data: { ...noticeData, pushSentAt: null },
    overrideAccess: true,
    context: { skipPush: true },
  });
  console.log(
    "notice updated (sendPush left false — enable in /admin during demo)",
  );
} else {
  await payload.create({
    collection: "notices",
    data: noticeData,
    overrideAccess: true,
    context: { skipPush: true },
  });
  console.log(
    "notice created (sendPush left false — enable in /admin during demo)",
  );
}

const newsTitle = "Welcome to class updates (demo)";
const newsExisting = await payload.find({
  collection: "news",
  where: { title: { equals: newsTitle } },
  limit: 1,
  overrideAccess: true,
});
const newsData = {
  title: newsTitle,
  date: today,
  tag: "Demo",
  summary:
    "Parents can follow classes for calendar and optional phone notifications.",
  body: "Albert Primary is piloting class calendars, home-screen install, and Web Push notices. No parent accounts and no pupil names are stored for push.",
  published: true,
};
if (newsExisting.docs[0]) {
  await payload.update({
    collection: "news",
    id: newsExisting.docs[0].id,
    data: newsData,
    overrideAccess: true,
  });
} else {
  await payload.create({
    collection: "news",
    data: newsData,
    overrideAccess: true,
  });
}
console.log("news demo item ready");

console.log("\nSeed complete.");
console.log(`Today (London): ${today}`);
console.log(`Tomorrow (London): ${tomorrow}`);
console.log(
  "Demo tip: /classes/year-3 → follow → /admin Notices → tick Send push → save.",
);

process.exit(0);
