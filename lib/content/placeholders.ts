/** Illustrated avatar placeholders (not real students). */
export const placeholderAvatars = [
  {
    id: "boy",
    src: "/placeholders/avatar-boy.jpg",
    alt: "Friendly illustrated boy avatar placeholder",
    colorToken: "nav1" as const,
  },
  {
    id: "girl",
    src: "/placeholders/avatar-girl.jpg",
    alt: "Friendly illustrated girl avatar placeholder",
    colorToken: "nav3" as const,
  },
  {
    id: "buddy-a",
    src: "/placeholders/avatar-buddy-a.jpg",
    alt: "Friendly illustrated child avatar placeholder",
    colorToken: "nav5" as const,
  },
  {
    id: "buddy-b",
    src: "/placeholders/avatar-buddy-b.jpg",
    alt: "Friendly illustrated child avatar placeholder",
    colorToken: "nav4" as const,
  },
] as const;

export const valueWords = ["Belonging", "Growing", "Succeeding"] as const;
