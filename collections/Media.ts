import type { CollectionConfig } from "payload";

import { contentEditorAccess, publicRead } from "@/lib/access";

export const Media: CollectionConfig = {
  slug: "media",
  labels: {
    singular: "Media",
    plural: "Media",
  },
  admin: {
    useAsTitle: "alt",
    defaultColumns: ["filename", "alt", "updatedAt"],
    description:
      "Images for news and pages. Local disk for now; Cloudflare R2 when credentials are set.",
  },
  upload: {
    staticDir: "media",
    mimeTypes: ["image/*"],
  },
  access: {
    read: publicRead,
    create: contentEditorAccess,
    update: contentEditorAccess,
    delete: contentEditorAccess,
  },
  fields: [
    {
      name: "alt",
      type: "text",
      required: true,
      admin: {
        description: "Accessible description of the image.",
      },
    },
  ],
};
