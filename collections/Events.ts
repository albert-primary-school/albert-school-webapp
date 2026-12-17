import type { CollectionConfig } from "payload";

import { eventsNoticesAccess, publicRead } from "@/lib/access";

export const EVENT_TYPES = [
  { label: "PE", value: "pe" },
  { label: "Swimming", value: "swimming" },
  { label: "Library", value: "library" },
  { label: "Trip", value: "trip" },
  { label: "Non-uniform", value: "non-uniform" },
  { label: "Assembly", value: "assembly" },
  { label: "Holiday", value: "holiday" },
  { label: "Event", value: "event" },
] as const;

export const Events: CollectionConfig = {
  slug: "events",
  labels: {
    singular: "Event",
    plural: "Events",
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "type", "date", "isWholeSchool", "reminder"],
    description: "Class calendar events and weekly routines.",
  },
  access: {
    read: publicRead,
    create: eventsNoticesAccess,
    update: eventsNoticesAccess,
    delete: eventsNoticesAccess,
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      name: "type",
      type: "select",
      required: true,
      options: [...EVENT_TYPES],
      defaultValue: "event",
    },
    {
      name: "isWholeSchool",
      type: "checkbox",
      defaultValue: false,
      admin: {
        description: "Show on every class calendar and feed.",
      },
    },
    {
      name: "classes",
      type: "relationship",
      relationTo: "classes",
      hasMany: true,
      admin: {
        condition: (_, siblingData) => !siblingData?.isWholeSchool,
        description: "Target classes (ignored when whole-school).",
      },
    },
    {
      name: "date",
      type: "date",
      required: true,
      admin: {
        date: {
          pickerAppearance: "dayOnly",
          displayFormat: "dd MMM yyyy",
        },
        description: "Start date (or single date for one-off events).",
      },
    },
    {
      name: "time",
      type: "text",
      admin: {
        description:
          "Optional HH:mm in Europe/London. Leave blank for all-day.",
      },
      validate: (value: string | null | undefined) => {
        if (!value) return true;
        return /^\d{2}:\d{2}$/.test(value)
          ? true
          : "Use HH:mm format (e.g. 09:30).";
      },
    },
    {
      name: "repeatWeekly",
      type: "checkbox",
      defaultValue: false,
    },
    {
      name: "repeatWeekday",
      type: "number",
      min: 0,
      max: 6,
      admin: {
        condition: (_, siblingData) => Boolean(siblingData?.repeatWeekly),
        description: "0 = Sunday … 6 = Saturday.",
      },
    },
    {
      name: "repeatUntil",
      type: "date",
      admin: {
        condition: (_, siblingData) => Boolean(siblingData?.repeatWeekly),
        date: {
          pickerAppearance: "dayOnly",
          displayFormat: "dd MMM yyyy",
        },
        description: "Last date inclusive for weekly repeats.",
      },
    },
    {
      name: "note",
      type: "textarea",
      admin: {
        description: "Optional parent-facing detail (no pupil names).",
      },
    },
    {
      name: "reminder",
      type: "checkbox",
      defaultValue: true,
      admin: {
        description: "ICS VALARM + evening-before push reminder.",
      },
    },
  ],
};
