import type { CollectionConfig } from "payload";

import { adminOnly, contentEditorAccess, publicRead } from "@/lib/access";

export const Classes: CollectionConfig = {
  slug: "classes",
  labels: {
    singular: "Class",
    plural: "Classes",
  },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "slug", "teacher", "sortOrder"],
    description: "Year groups and classes (Nursery–Year 6).",
  },
  access: {
    read: publicRead,
    create: adminOnly,
    update: contentEditorAccess,
    delete: adminOnly,
  },
  fields: [
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
      admin: {
        description: "URL slug, e.g. nursery, reception, year-1 … year-6.",
      },
    },
    {
      name: "name",
      type: "text",
      required: true,
    },
    {
      name: "teacher",
      type: "text",
      required: true,
      admin: {
        description: "Display name only (no personal contact details).",
      },
    },
    {
      name: "colour",
      type: "text",
      required: true,
      defaultValue: "#128038",
      admin: {
        description: "Hex or theme token for badges (e.g. #128038).",
      },
    },
    {
      name: "sortOrder",
      type: "number",
      required: true,
      defaultValue: 0,
      admin: {
        description: "Display order (Nursery first → Year 6).",
      },
    },
  ],
};
