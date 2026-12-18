import type {
  CollectionBeforeValidateHook,
  CollectionConfig,
  Where,
} from "payload";

import { adminOnly, isAdminRole } from "@/lib/access";

const MAX_EDGE = 2400;

type HeroSlideData = {
  approvedForPublic?: boolean | null;
  visibility?: "hide" | "show" | null;
};

/** Show is only kept when the picture is approved for the public website. */
export const keepHiddenUntilApproved: CollectionBeforeValidateHook = ({
  data,
  originalDoc,
}) => {
  if (!data) return data;

  const incoming = data as HeroSlideData;
  const previous = originalDoc as HeroSlideData | undefined;
  const approved =
    typeof incoming.approvedForPublic === "boolean"
      ? incoming.approvedForPublic
      : Boolean(previous?.approvedForPublic);

  if (incoming.visibility === "show" && !approved) {
    incoming.visibility = "hide";
  }

  return data;
};

async function revalidateHomepage() {
  try {
    const { revalidatePath } = await import("next/cache");
    revalidatePath("/");
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    // Payload CLI and scripts are not inside a Next.js request.
    if (message.includes("static generation store missing")) return;
    console.warn("[hero-slides] could not refresh the homepage:", error);
  }
}

export const HeroSlides: CollectionConfig = {
  slug: "hero-slides",
  labels: {
    singular: "Hero slide",
    plural: "Hero slides",
  },
  admin: {
    useAsTitle: "alt",
    defaultColumns: ["filename", "alt", "visibility", "sortOrder", "updatedAt"],
    description:
      "Homepage carousel pictures. Upload as many as you need. Hide keeps a picture in the CMS. Show puts it on the homepage after it is approved. Pictures stay whole and centered; green fills the space around them. Local disk until Cloudflare R2 is connected.",
  },
  upload: {
    staticDir: "hero-slides",
    mimeTypes: ["image/jpeg", "image/png", "image/webp"],
    crop: false,
    focalPoint: false,
    // Sharp rotates from EXIF, then shrinks only when an edge exceeds 2400px.
    // fit inside keeps the aspect ratio. withoutEnlargement leaves small files small.
    resizeOptions: {
      width: MAX_EDGE,
      height: MAX_EDGE,
      fit: "inside",
      withoutEnlargement: true,
    },
  },
  access: {
    read: ({ req: { user } }) => {
      if (isAdminRole(user)) return true;
      const shownPublicly: Where = {
        and: [
          { visibility: { equals: "show" } },
          { approvedForPublic: { equals: true } },
        ],
      };
      return shownPublicly;
    },
    create: adminOnly,
    update: adminOnly,
    delete: adminOnly,
  },
  hooks: {
    beforeValidate: [keepHiddenUntilApproved],
    afterChange: [revalidateHomepage],
    afterDelete: [revalidateHomepage],
  },
  fields: [
    {
      name: "alt",
      type: "text",
      required: true,
      admin: {
        description: "Accessible description of the picture.",
      },
    },
    {
      name: "caption",
      type: "text",
      admin: {
        description: "Short label read out with the slide dots.",
      },
    },
    {
      name: "sortOrder",
      type: "number",
      defaultValue: 0,
      admin: {
        description: "Lower numbers appear first.",
      },
    },
    {
      name: "approvedForPublic",
      type: "checkbox",
      defaultValue: false,
      label: "Approved for the public website",
      admin: {
        description:
          "Tick only when the school may publish this picture. Do not upload pupil photos unless the school already has consent.",
      },
    },
    {
      name: "visibility",
      type: "select",
      required: true,
      defaultValue: "hide",
      label: "Show on homepage",
      options: [
        { label: "Hide", value: "hide" },
        { label: "Show", value: "show" },
      ],
      admin: {
        description:
          "Hide keeps the picture in the CMS. Show puts it on the homepage. Show is saved as Hide until the picture is approved.",
        components: {
          Cell: "@/components/admin/HeroVisibilityCell#HeroVisibilityCell",
        },
      },
    },
  ],
};
