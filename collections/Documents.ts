import type { CollectionConfig } from "payload";

import { contentEditorAccess, publicRead } from "@/lib/access";

export const Documents: CollectionConfig = {
  slug: "documents",
  labels: {
    singular: "Document",
    plural: "Documents",
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "category", "updatedAt"],
    description:
      "PDFs and files for parents (policies, letters, forms). Local disk until R2 is connected.",
  },
  upload: {
    staticDir: "documents",
    mimeTypes: ["application/pdf"],
  },
  access: {
    read: publicRead,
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
      name: "category",
      type: "select",
      required: true,
      options: [
        { label: "Policies", value: "policies" },
        { label: "Letters", value: "letters" },
        { label: "Forms", value: "forms" },
        { label: "Term Dates", value: "term-dates" },
        { label: "Other", value: "other" },
      ],
      defaultValue: "policies",
    },
  ],
};
