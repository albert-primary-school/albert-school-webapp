import type { CollectionConfig, Where } from "payload";

const isAdmin = (role: unknown): boolean => role === "admin";

export const Users: CollectionConfig = {
  slug: "users",
  labels: {
    singular: "Staff user",
    plural: "Staff users",
  },
  admin: {
    useAsTitle: "email",
    defaultColumns: ["email", "role", "updatedAt"],
    description: "Staff-only accounts for the CMS (not for parents).",
  },
  auth: true,
  access: {
    admin: ({ req: { user } }) => Boolean(user),
    read: ({ req: { user } }) => {
      if (!user) return false;
      if (isAdmin(user.role)) return true;
      return { id: { equals: user.id } } satisfies Where;
    },
    // Allow unauthenticated create so Payload’s first-user flow works;
    // afterwards only admins can create staff accounts.
    create: ({ req: { user } }) => !user || isAdmin(user.role),
    update: ({ req: { user } }) => {
      if (!user) return false;
      if (isAdmin(user.role)) return true;
      return { id: { equals: user.id } } satisfies Where;
    },
    delete: ({ req: { user } }) => isAdmin(user?.role),
  },
  fields: [
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "editor",
      options: [
        { label: "Admin", value: "admin" },
        { label: "Editor", value: "editor" },
        { label: "Teacher", value: "teacher" },
      ],
      admin: {
        description:
          "admin: full access; editor: content management; teacher: reserved for class-scoped calendar/notices.",
      },
      access: {
        update: ({ req: { user } }) => isAdmin(user?.role),
      },
    },
  ],
  hooks: {
    beforeValidate: [
      async ({ data, operation, req }) => {
        if (operation !== "create" || !data) return data;

        const existing = await req.payload.find({
          collection: "users",
          limit: 1,
          depth: 0,
        });

        // First staff user is always an admin.
        if (existing.totalDocs === 0) {
          data.role = "admin";
        }

        return data;
      },
    ],
  },
};
