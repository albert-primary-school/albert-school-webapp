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

export type HeroCarouselSlide = {
  id: string;
  src: string;
  alt: string;
  caption: string;
};

/** Illustrated school-kid hero carousel scenes (no real student photos). */
export const heroCarouselSlides: readonly HeroCarouselSlide[] = [
  {
    id: "classroom",
    src: "/placeholders/carousel-classroom.svg",
    alt: "Illustrated sunny primary classroom with cheerful children learning together",
    caption: "Inquisitive, creative, independent learners",
  },
  {
    id: "playground",
    src: "/placeholders/carousel-playground.svg",
    alt: "Illustrated sunny school playground with cheerful children playing outdoors",
    caption: "Active, joyful outdoor play and friendship",
  },
  {
    id: "creative",
    src: "/placeholders/carousel-creative.svg",
    alt: "Illustrated creative arts and music room with cheerful children painting and making music",
    caption: "Expressive arts, music and creativity",
  },
  {
    id: "reading",
    src: "/placeholders/carousel-reading.svg",
    alt: "Illustrated cosy school reading corner with cheerful children reading storybooks together",
    caption: "A love of reading and discovery",
  },
];
