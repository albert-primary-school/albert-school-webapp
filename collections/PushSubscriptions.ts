import type { CollectionConfig } from "payload";

import { adminOnly } from "@/lib/access";

export const PushSubscriptions: CollectionConfig = {
  slug: "push-subscriptions",
  labels: {
    singular: "Push subscription",
    plural: "Push subscriptions",
  },
  admin: {
    useAsTitle: "endpoint",
    defaultColumns: ["endpoint", "updatedAt"],
    description:
      "Anonymous Web Push tokens. API-managed; admins may view counts for debug only.",
  },
  access: {
    read: adminOnly,
    create: () => false,
    update: () => false,
    delete: adminOnly,
  },
  fields: [
    {
      name: "endpoint",
      type: "text",
      required: true,
      unique: true,
      index: true,
    },
    {
      name: "p256dh",
      type: "text",
      required: true,
    },
    {
      name: "auth",
      type: "text",
      required: true,
    },
    {
      name: "classes",
      type: "json",
      required: true,
      admin: {
        description: 'Array of followed class slugs, e.g. ["year-3"].',
      },
    },
  ],
};
