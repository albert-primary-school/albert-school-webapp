import type { CollectionConfig } from "payload";

import { contentEditorAccess } from "@/lib/access";

export const News: CollectionConfig = {
  slug: "news",
  labels: {
    singular: "News item",
    plural: "News",
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "date", "tag", "published"],
    description: "News and newsletter-style updates for the public site.",
  },
  access: {
    read: ({ req: { user } }) => {
      if (user) return true;
      return { published: { equals: true } };
    },
    create: contentEditorAccess,
    update: contentEditorAccess,
    delete: contentEditorAccess,
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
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
      },
    },
    {
      name: "tag",
      type: "text",
      required: true,
      defaultValue: "News",
    },
    {
      name: "summary",
      type: "textarea",
      required: true,
    },
    {
      name: "body",
      type: "textarea",
      required: true,
      admin: {
        description: "Plain text for now; rich text can follow in Spec 018.",
      },
    },
    {
      name: "published",
      type: "checkbox",
      defaultValue: false,
      admin: {
        position: "sidebar",
        description: "Unpublished items stay off the public site.",
      },
    },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      admin: {
        position: "sidebar",
      },
    },
  ],
};
