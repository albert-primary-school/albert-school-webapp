export const VARIANT_IDS = [
  "coety-classic",
  "albert-play",
  "sunshine-coast",
  "berry-burst",
  "ocean-bubbles",
  "pastel-playground",
  "rainbow-parade",
  "bold-blocks",
  "frame-gallery",
  "bilingual-bounce",
] as const;

export type VariantId = (typeof VARIANT_IDS)[number];

export type NavPattern = "classic" | "colorBlocks" | "minimal" | "utilityFirst";
export type HeroStyle = "brandPanel" | "carousel" | "gradient" | "banner";
export type Density = "comfortable" | "airy" | "compact";
export type StraplineLayout = "stacked" | "split";
export type MotionLevel = "calm" | "playful" | "lively";
export type FrameStyle = "soft" | "thick" | "rainbow";
export type FontPair = "playful" | "rounded" | "hand";
export type LayoutMode =
  | "coetyShowcase"
  | "coverReveal"
  | "curtainPull"
  | "fixedParallax"
  | "splitSticky"
  | "bentoMosaic"
  | "stickyDeck"
  | "asymmetricSplit"
  | "overlappingDock"
  | "bilingualTracks";

export type ThemeVariant = {
  id: VariantId;
  label: string;
  blurb: string;
  layoutMode: LayoutMode;
  navPattern: NavPattern;
  heroStyle: HeroStyle;
  showWave: boolean;
  density: Density;
  straplineLayout: StraplineLayout;
  brandScale: "normal" | "large";
  motion: MotionLevel;
  frameStyle: FrameStyle;
  fontPair: FontPair;
  showMottoFlow: boolean;
  showValueOverlay: boolean;
  vars: Record<string, string>;
};

const rainbowNav = {
  "--color-nav-1": "#CF007A",
  "--color-nav-2": "#EA0035",
  "--color-nav-3": "#F36C21",
  "--color-nav-4": "#3A9F00",
  "--color-nav-5": "#573375",
  "--color-nav-6": "#36499E",
};

const playfulRadius = {
  "--radius-sm": "0.65rem",
  "--radius-md": "1rem",
  "--radius-lg": "1.5rem",
};

export const DEFAULT_VARIANT: VariantId = "coety-classic";

export const variants: ThemeVariant[] = [
  {
    id: "coety-classic",
    label: "Coety",
    blurb:
      "Albert crest, light flowing gradient, glowing cut-outs & floating cards",
    layoutMode: "coetyShowcase",
    navPattern: "colorBlocks",
    heroStyle: "brandPanel",
    showWave: true,
    density: "comfortable",
    straplineLayout: "stacked",
    brandScale: "large",
    motion: "playful",
    frameStyle: "thick",
    fontPair: "hand",
    showMottoFlow: true,
    showValueOverlay: true,
    vars: {
      ...playfulRadius,
      ...rainbowNav,
      "--color-brand": "#36499E",
      "--color-brand-fg": "#FFFFFF",
      "--color-secondary": "#F36C21",
      "--color-secondary-fg": "#FFFFFF",
      "--color-accent": "#CF007A",
      "--color-surface": "#FFFFFF",
      "--color-surface-muted": "#EEF1F8",
      "--color-header-bg": "#F5F7FF",
      "--color-ink": "#1A1F2E",
      "--color-muted": "#5C6578",
      "--color-border": "#C9D0E8",
      "--color-focus": "#36499E",
      "--color-utility": "#2A3A7A",
      "--color-utility-fg": "#FFFFFF",
      "--shadow-card": "0 12px 32px rgba(54, 73, 158, 0.14)",
      "--space-section": "3.5rem",
      "--hero-gradient":
        "linear-gradient(120deg, #7eb8ff, #b8a6ff, #ff9ecf, #ffd28a, #7eb8ff)",
      "--hero-gradient-light":
        "linear-gradient(120deg, #e8f3ff, #f3e8ff, #ffe8f4, #fff5dc, #e4fbf1, #e8f3ff)",
      "--life-bg":
        "linear-gradient(135deg, #fff3e0 0%, #f3e8ff 50%, #e3f2fd 100%)",
      "--wave-color": "#4A6BC8",
      "--motto-ribbon": "rgba(255, 255, 255, 0.88)",
      "--frame-border": "#36499E",
    },
  },
  {
    id: "albert-play",
    label: "Albert Play",
    blurb: "Sticky full-screen landing picture with rising content sheet",
    layoutMode: "coverReveal",
    navPattern: "colorBlocks",
    heroStyle: "brandPanel",
    showWave: true,
    density: "comfortable",
    straplineLayout: "stacked",
    brandScale: "large",
    motion: "playful",
    frameStyle: "thick",
    fontPair: "playful",
    showMottoFlow: true,
    showValueOverlay: true,
    vars: {
      ...playfulRadius,
      "--color-nav-1": "#148A3C",
      "--color-nav-2": "#3A9F00",
      "--color-nav-3": "#F36C21",
      "--color-nav-4": "#FFB703",
      "--color-nav-5": "#2D7A4F",
      "--color-nav-6": "#EA0035",
      "--color-brand": "#148A3C",
      "--color-brand-fg": "#FFFFFF",
      "--color-secondary": "#FFB703",
      "--color-secondary-fg": "#1A1F2E",
      "--color-accent": "#F36C21",
      "--color-surface": "#FFFFFF",
      "--color-surface-muted": "#EAF7EE",
      "--color-header-bg": "#E2F6E8",
      "--color-ink": "#0F2A18",
      "--color-muted": "#3F5A48",
      "--color-border": "#B7D9C2",
      "--color-focus": "#148A3C",
      "--color-utility": "#0F5C2C",
      "--color-utility-fg": "#FFFFFF",
      "--shadow-card": "0 12px 28px rgba(20, 138, 60, 0.14)",
      "--space-section": "3.5rem",
      "--hero-gradient":
        "linear-gradient(120deg, #3A9F00, #7CDB3A, #FFB703, #F36C21, #3A9F00)",
      "--hero-gradient-light":
        "linear-gradient(120deg, #e8fbed, #f6ffe0, #fff6db, #ffece0, #e8fbed)",
      "--life-bg":
        "linear-gradient(135deg, #e6faec 0%, #fff8d6 52%, #ffe8d6 100%)",
      "--wave-color": "#148A3C",
      "--motto-ribbon": "rgba(255, 255, 255, 0.88)",
      "--frame-border": "#3A9F00",
    },
  },
  {
    id: "sunshine-coast",
    label: "Sunshine",
    blurb: "Scroll curtain pull reveal over sunny coastal tones",
    layoutMode: "curtainPull",
    navPattern: "colorBlocks",
    heroStyle: "gradient",
    showWave: true,
    density: "airy",
    straplineLayout: "stacked",
    brandScale: "normal",
    motion: "lively",
    frameStyle: "soft",
    fontPair: "rounded",
    showMottoFlow: true,
    showValueOverlay: false,
    vars: {
      ...playfulRadius,
      "--radius-lg": "1.75rem",
      "--color-nav-1": "#1E90FF",
      "--color-nav-2": "#FFB703",
      "--color-nav-3": "#FF6B6B",
      "--color-nav-4": "#20C997",
      "--color-nav-5": "#4D96FF",
      "--color-nav-6": "#FF8C42",
      "--color-brand": "#1E90FF",
      "--color-brand-fg": "#FFFFFF",
      "--color-secondary": "#FFB703",
      "--color-secondary-fg": "#1A1F2E",
      "--color-accent": "#FF6B6B",
      "--color-surface": "#FFFFFF",
      "--color-surface-muted": "#EAF4FF",
      "--color-header-bg": "#FFF6DB",
      "--color-ink": "#1A2A3A",
      "--color-muted": "#5A6B7A",
      "--color-border": "#BFD9F5",
      "--color-focus": "#1E90FF",
      "--color-utility": "#0D6EFD",
      "--color-utility-fg": "#FFFFFF",
      "--shadow-card": "0 14px 34px rgba(30, 144, 255, 0.16)",
      "--space-section": "4rem",
      "--hero-gradient":
        "linear-gradient(120deg, #4D96FF, #7EB8FF, #FFD28A, #FF6B6B, #4D96FF)",
      "--hero-gradient-light":
        "linear-gradient(120deg, #e3f2ff, #fff7d6, #ffe8e8, #e0faf2, #e3f2ff)",
      "--life-bg":
        "linear-gradient(135deg, #e0f2ff 0%, #fff6d1 50%, #ffe6e6 100%)",
      "--wave-color": "#4D96FF",
      "--motto-ribbon": "rgba(255, 255, 255, 0.88)",
      "--frame-border": "#FFB703",
    },
  },
  {
    id: "berry-burst",
    label: "Berry",
    blurb:
      "Coety fixed-backdrop parallax, 3 floating cards, arching wave & bars",
    layoutMode: "fixedParallax",
    navPattern: "colorBlocks",
    heroStyle: "carousel",
    showWave: true,
    density: "comfortable",
    straplineLayout: "stacked",
    brandScale: "normal",
    motion: "lively",
    frameStyle: "rainbow",
    fontPair: "playful",
    showMottoFlow: true,
    showValueOverlay: true,
    vars: {
      ...playfulRadius,
      "--color-nav-1": "#CF007A",
      "--color-nav-2": "#EA0035",
      "--color-nav-3": "#FF4D6D",
      "--color-nav-4": "#3A9F00",
      "--color-nav-5": "#9B2226",
      "--color-nav-6": "#F72585",
      "--color-brand": "#CF007A",
      "--color-brand-fg": "#FFFFFF",
      "--color-secondary": "#3A9F00",
      "--color-secondary-fg": "#FFFFFF",
      "--color-accent": "#EA0035",
      "--color-surface": "#FFFFFF",
      "--color-surface-muted": "#FFF0F6",
      "--color-header-bg": "#FFF0F7",
      "--color-ink": "#2A1020",
      "--color-muted": "#6B4A5A",
      "--color-border": "#F5C2D8",
      "--color-focus": "#CF007A",
      "--color-utility": "#9B0660",
      "--color-utility-fg": "#FFFFFF",
      "--shadow-card": "0 14px 32px rgba(207, 0, 122, 0.16)",
      "--space-section": "3.5rem",
      "--hero-gradient":
        "linear-gradient(120deg, #CF007A, #FF4D6D, #FFB703, #3A9F00, #CF007A)",
      "--hero-gradient-light":
        "linear-gradient(120deg, #ffe8f4, #fff0e6, #fff8d6, #e9fce8, #ffe8f4)",
      "--life-bg":
        "linear-gradient(135deg, #ffe6f2 0%, #fff2db 50%, #e6fae9 100%)",
      "--wave-color": "#CF007A",
      "--motto-ribbon": "rgba(255, 255, 255, 0.86)",
      "--frame-border": "#EA0035",
    },
  },
  {
    id: "ocean-bubbles",
    label: "Ocean",
    blurb: "Sticky split-screen story with floating ocean cards",
    layoutMode: "splitSticky",
    navPattern: "colorBlocks",
    heroStyle: "gradient",
    showWave: true,
    density: "airy",
    straplineLayout: "stacked",
    brandScale: "normal",
    motion: "playful",
    frameStyle: "soft",
    fontPair: "rounded",
    showMottoFlow: true,
    showValueOverlay: false,
    vars: {
      ...playfulRadius,
      "--color-nav-1": "#0F6A6A",
      "--color-nav-2": "#20C997",
      "--color-nav-3": "#FF8C42",
      "--color-nav-4": "#15AABF",
      "--color-nav-5": "#087F5B",
      "--color-nav-6": "#FF6B6B",
      "--color-brand": "#0F6A6A",
      "--color-brand-fg": "#FFFFFF",
      "--color-secondary": "#FF8C42",
      "--color-secondary-fg": "#1A1F2E",
      "--color-accent": "#20C997",
      "--color-surface": "#FFFFFF",
      "--color-surface-muted": "#E6F6F4",
      "--color-header-bg": "#E4F7F5",
      "--color-ink": "#123038",
      "--color-muted": "#4F6B6F",
      "--color-border": "#B7E0DA",
      "--color-focus": "#0F6A6A",
      "--color-utility": "#0B4F4F",
      "--color-utility-fg": "#FFFFFF",
      "--shadow-card": "0 12px 30px rgba(15, 106, 106, 0.14)",
      "--space-section": "4rem",
      "--hero-gradient":
        "linear-gradient(120deg, #15AABF, #20C997, #7EB8FF, #FF8C42, #15AABF)",
      "--hero-gradient-light":
        "linear-gradient(120deg, #dff9f5, #e3f4ff, #fff0e3, #e6fff6, #dff9f5)",
      "--life-bg":
        "linear-gradient(135deg, #d9f7f4 0%, #e6f3ff 52%, #ffefe0 100%)",
      "--wave-color": "#15AABF",
      "--motto-ribbon": "rgba(255, 255, 255, 0.88)",
      "--frame-border": "#20C997",
    },
  },
  {
    id: "pastel-playground",
    label: "Pastel",
    blurb: "Bento magazine mosaic grid with soft pastel tiles",
    layoutMode: "bentoMosaic",
    navPattern: "colorBlocks",
    heroStyle: "brandPanel",
    showWave: true,
    density: "airy",
    straplineLayout: "stacked",
    brandScale: "normal",
    motion: "calm",
    frameStyle: "soft",
    fontPair: "rounded",
    showMottoFlow: true,
    showValueOverlay: false,
    vars: {
      "--radius-sm": "0.9rem",
      "--radius-md": "1.25rem",
      "--radius-lg": "2rem",
      "--color-nav-1": "#F783AC",
      "--color-nav-2": "#FFA8A8",
      "--color-nav-3": "#FFD8A8",
      "--color-nav-4": "#8CE99A",
      "--color-nav-5": "#B197FC",
      "--color-nav-6": "#74C0FC",
      "--color-brand": "#845EF7",
      "--color-brand-fg": "#FFFFFF",
      "--color-secondary": "#F783AC",
      "--color-secondary-fg": "#1A1F2E",
      "--color-accent": "#74C0FC",
      "--color-surface": "#FFFFFF",
      "--color-surface-muted": "#F8F4FF",
      "--color-header-bg": "#F5F0FF",
      "--color-ink": "#2B2440",
      "--color-muted": "#6B6280",
      "--color-border": "#E0D4F7",
      "--color-focus": "#845EF7",
      "--color-utility": "#7048E8",
      "--color-utility-fg": "#FFFFFF",
      "--shadow-card": "0 16px 36px rgba(132, 94, 247, 0.12)",
      "--space-section": "4.25rem",
      "--hero-gradient":
        "linear-gradient(120deg, #B197FC, #F783AC, #FFD8A8, #74C0FC, #B197FC)",
      "--hero-gradient-light":
        "linear-gradient(120deg, #f3ecff, #ffebf2, #fff4e3, #e8f5ff, #f3ecff)",
      "--life-bg":
        "linear-gradient(135deg, #f5edff 0%, #ffeaf2 50%, #e8f6ff 100%)",
      "--wave-color": "#B197FC",
      "--motto-ribbon": "rgba(255, 255, 255, 0.9)",
      "--frame-border": "#F783AC",
    },
  },
  {
    id: "rainbow-parade",
    label: "Rainbow",
    blurb: "Layered stacking card deck that deals sections on scroll",
    layoutMode: "stickyDeck",
    navPattern: "colorBlocks",
    heroStyle: "gradient",
    showWave: true,
    density: "comfortable",
    straplineLayout: "stacked",
    brandScale: "large",
    motion: "lively",
    frameStyle: "rainbow",
    fontPair: "playful",
    showMottoFlow: true,
    showValueOverlay: true,
    vars: {
      ...playfulRadius,
      ...rainbowNav,
      "--color-brand": "#5C7CFA",
      "--color-brand-fg": "#FFFFFF",
      "--color-secondary": "#FF922B",
      "--color-secondary-fg": "#1A1F2E",
      "--color-accent": "#F06595",
      "--color-surface": "#FFFFFF",
      "--color-surface-muted": "#F5F6F8",
      "--color-header-bg": "#F4F6FF",
      "--color-ink": "#1A1F2E",
      "--color-muted": "#5C6578",
      "--color-border": "#D0D5DD",
      "--color-focus": "#5C7CFA",
      "--color-utility": "#364FC7",
      "--color-utility-fg": "#FFFFFF",
      "--shadow-card": "0 14px 34px rgba(92, 124, 250, 0.16)",
      "--space-section": "3.5rem",
      "--hero-gradient":
        "linear-gradient(120deg, #FF6B6B, #FFB703, #3A9F00, #4D96FF, #CF007A, #FF6B6B)",
      "--hero-gradient-light":
        "linear-gradient(120deg, #ffebeb, #fff6db, #e8fce8, #e6f0ff, #ffe8f4, #ffebeb)",
      "--life-bg":
        "linear-gradient(135deg, #ffe8f0 0%, #fff6d9 35%, #e6fae9 70%, #e6f0ff 100%)",
      "--wave-color": "#5C7CFA",
      "--motto-ribbon": "rgba(255, 255, 255, 0.84)",
      "--frame-border": "#FF922B",
    },
  },
  {
    id: "bold-blocks",
    label: "Bold Blocks",
    blurb: "Asymmetric 60/40 editorial colour-block bands",
    layoutMode: "asymmetricSplit",
    navPattern: "colorBlocks",
    heroStyle: "banner",
    showWave: false,
    density: "comfortable",
    straplineLayout: "stacked",
    brandScale: "large",
    motion: "playful",
    frameStyle: "thick",
    fontPair: "playful",
    showMottoFlow: true,
    showValueOverlay: false,
    vars: {
      ...playfulRadius,
      "--radius-md": "0.75rem",
      ...rainbowNav,
      "--color-brand": "#2B3A8F",
      "--color-brand-fg": "#FFFFFF",
      "--color-secondary": "#FF922B",
      "--color-secondary-fg": "#1A1F2E",
      "--color-accent": "#EA0035",
      "--color-surface": "#FFFFFF",
      "--color-surface-muted": "#E8ECF8",
      "--color-header-bg": "#EDF1FC",
      "--color-ink": "#121826",
      "--color-muted": "#4B5563",
      "--color-border": "#B8C1E0",
      "--color-focus": "#2B3A8F",
      "--color-utility": "#1B275F",
      "--color-utility-fg": "#FFFFFF",
      "--shadow-card": "0 10px 24px rgba(43, 58, 143, 0.18)",
      "--space-section": "3rem",
      "--hero-gradient":
        "linear-gradient(135deg, #2B3A8F 0%, #5C7CFA 40%, #FF922B 100%)",
      "--hero-gradient-light":
        "linear-gradient(120deg, #e8eeff, #fff1e3, #ffe8ee, #e8eeff)",
      "--life-bg":
        "linear-gradient(135deg, #e8edff 0%, #fff0e0 55%, #ffe5ec 100%)",
      "--wave-color": "#2B3A8F",
      "--motto-ribbon": "rgba(255, 255, 255, 0.9)",
      "--frame-border": "#2B3A8F",
    },
  },
  {
    id: "frame-gallery",
    label: "Frames",
    blurb: "Overlapping 3-card hero dock + polaroid-tilted gallery frames",
    layoutMode: "overlappingDock",
    navPattern: "colorBlocks",
    heroStyle: "carousel",
    showWave: true,
    density: "comfortable",
    straplineLayout: "stacked",
    brandScale: "normal",
    motion: "playful",
    frameStyle: "rainbow",
    fontPair: "rounded",
    showMottoFlow: true,
    showValueOverlay: true,
    vars: {
      ...playfulRadius,
      "--radius-lg": "1.75rem",
      ...rainbowNav,
      "--color-brand": "#E8590C",
      "--color-brand-fg": "#FFFFFF",
      "--color-secondary": "#36499E",
      "--color-secondary-fg": "#FFFFFF",
      "--color-accent": "#3A9F00",
      "--color-surface": "#FFFFFF",
      "--color-surface-muted": "#FFF4EB",
      "--color-header-bg": "#FFF4EA",
      "--color-ink": "#1A1F2E",
      "--color-muted": "#6B5A4E",
      "--color-border": "#F5D0B5",
      "--color-focus": "#E8590C",
      "--color-utility": "#D9480F",
      "--color-utility-fg": "#FFFFFF",
      "--shadow-card": "0 16px 36px rgba(232, 89, 12, 0.14)",
      "--space-section": "3.5rem",
      "--hero-gradient":
        "linear-gradient(120deg, #E8590C, #FFB703, #36499E, #CF007A, #E8590C)",
      "--hero-gradient-light":
        "linear-gradient(120deg, #fff1e6, #fff8db, #ebeeff, #ffe8f3, #fff1e6)",
      "--life-bg":
        "linear-gradient(135deg, #fff0e0 0%, #fff7d6 50%, #e8eeff 100%)",
      "--wave-color": "#E8590C",
      "--motto-ribbon": "rgba(255, 255, 255, 0.86)",
      "--frame-border": "#36499E",
    },
  },
  {
    id: "bilingual-bounce",
    label: "Bilingual",
    blurb: "EN/CY dual-track staggered layout with colourful centre spine",
    layoutMode: "bilingualTracks",
    navPattern: "colorBlocks",
    heroStyle: "brandPanel",
    showWave: true,
    density: "comfortable",
    straplineLayout: "split",
    brandScale: "large",
    motion: "playful",
    frameStyle: "thick",
    fontPair: "hand",
    showMottoFlow: true,
    showValueOverlay: false,
    vars: {
      ...playfulRadius,
      "--radius-md": "9999px",
      ...rainbowNav,
      "--color-brand": "#2D6A4F",
      "--color-brand-fg": "#FFFFFF",
      "--color-secondary": "#D00000",
      "--color-secondary-fg": "#FFFFFF",
      "--color-accent": "#FFB703",
      "--color-surface": "#FFFFFF",
      "--color-surface-muted": "#F0F7F3",
      "--color-header-bg": "#ECF7F1",
      "--color-ink": "#1A1F2E",
      "--color-muted": "#4F5D56",
      "--color-border": "#C5D9CE",
      "--color-focus": "#2D6A4F",
      "--color-utility": "#1B4332",
      "--color-utility-fg": "#FFFFFF",
      "--shadow-card": "0 12px 28px rgba(45, 106, 79, 0.14)",
      "--space-section": "3.5rem",
      "--hero-gradient":
        "linear-gradient(120deg, #2D6A4F, #40916C, #FFB703, #D00000, #2D6A4F)",
      "--hero-gradient-light":
        "linear-gradient(120deg, #e6f7ee, #fff7db, #ffe8e8, #e6f7ee)",
      "--life-bg":
        "linear-gradient(135deg, #e3f7ec 0%, #fff6d6 50%, #ffe8e8 100%)",
      "--wave-color": "#2D6A4F",
      "--motto-ribbon": "rgba(255, 255, 255, 0.88)",
      "--frame-border": "#D00000",
    },
  },
];

export function isVariantId(
  value: string | null | undefined,
): value is VariantId {
  return !!value && (VARIANT_IDS as readonly string[]).includes(value);
}

export function getVariant(id: string | null | undefined): ThemeVariant {
  if (isVariantId(id)) {
    return variants.find((v) => v.id === id) ?? variants[0];
  }
  return variants.find((v) => v.id === DEFAULT_VARIANT) ?? variants[0];
}
