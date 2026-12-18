import type { CollectionConfig } from "payload";

import { eventsNoticesAccess, publicRead } from "@/lib/access";

export const Notices: CollectionConfig = {
  slug: "notices",
  labels: {
    singular: "Notice",
    plural: "Notices",
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "urgent", "sendPush", "pushSentAt", "updatedAt"],
    description: "Short class or whole-school notices for parents.",
  },
  access: {
    read: publicRead,
    create: eventsNoticesAccess,
    update: eventsNoticesAccess,
    delete: eventsNoticesAccess,
  },
  hooks: {
    afterChange: [
      async ({ doc, previousDoc, req, operation, context }) => {
        if (context?.skipPush) return doc;
        if (operation !== "create" && operation !== "update") return doc;
        if (!doc.sendPush || doc.pushSentAt) return doc;
        if (previousDoc?.pushSentAt) return doc;

        try {
          const { sendNoticePush } = await import("@/lib/server/push");
          await sendNoticePush(req.payload, doc, req);
        } catch (error) {
          req.payload.logger.error({
            msg: "Failed to send notice push",
            err: error instanceof Error ? error.message : String(error),
          });
        }

        return doc;
      },
    ],
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      name: "body",
      type: "textarea",
      required: true,
    },
    {
      name: "isWholeSchool",
      type: "checkbox",
      defaultValue: false,
    },
    {
      name: "classes",
      type: "relationship",
      relationTo: "classes",
      hasMany: true,
      admin: {
        condition: (_, siblingData) => !siblingData?.isWholeSchool,
      },
    },
    {
      name: "urgent",
      type: "checkbox",
      defaultValue: false,
    },
    {
      name: "sendPush",
      type: "checkbox",
      defaultValue: false,
      admin: {
        description:
          "When ticked, send Web Push to matching followers on save.",
      },
    },
    {
      name: "pushSentAt",
      type: "date",
      admin: {
        readOnly: true,
        description: "Set automatically after a successful push send.",
      },
      access: {
        update: () => false,
      },
    },
  ],
};
