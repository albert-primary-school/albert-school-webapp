import { defineConfig } from "@pandacss/dev";

export default defineConfig({
  presets: ["@pandacss/preset-base", "@pandacss/preset-panda"],
  preflight: true,
  jsxFramework: "react",

  include: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  exclude: [],

  theme: {
    extend: {
      breakpoints: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
      },
      tokens: {
        fonts: {
          display: {
            value:
              "var(--font-display), var(--font-display-playful), system-ui, sans-serif",
          },
          body: { value: "var(--font-body), system-ui, sans-serif" },
        },
        radii: {
          sm: { value: "var(--radius-sm)" },
          md: { value: "var(--radius-md)" },
          lg: { value: "var(--radius-lg)" },
          full: { value: "9999px" },
        },
        shadows: {
          card: { value: "var(--shadow-card)" },
        },
        spacing: {
          section: { value: "var(--space-section)" },
        },
        colors: {
          brand: { value: "var(--color-brand)" },
          "brand.fg": { value: "var(--color-brand-fg)" },
          secondary: { value: "var(--color-secondary)" },
          "secondary.fg": { value: "var(--color-secondary-fg)" },
          accent: { value: "var(--color-accent)" },
          surface: { value: "var(--color-surface)" },
          "surface.muted": { value: "var(--color-surface-muted)" },
          ink: { value: "var(--color-ink)" },
          muted: { value: "var(--color-muted)" },
          border: { value: "var(--color-border)" },
          focus: { value: "var(--color-focus)" },
          utility: { value: "var(--color-utility)" },
          "utility.fg": { value: "var(--color-utility-fg)" },
          nav1: { value: "var(--color-nav-1)" },
          nav2: { value: "var(--color-nav-2)" },
          nav3: { value: "var(--color-nav-3)" },
          nav4: { value: "var(--color-nav-4)" },
          nav5: { value: "var(--color-nav-5)" },
          nav6: { value: "var(--color-nav-6)" },
        },
      },
      semanticTokens: {
        colors: {
          bg: { value: "{colors.surface}" },
          fg: { value: "{colors.ink}" },
          "bg.muted": { value: "{colors.surface.muted}" },
          "button.solid.bg": { value: "{colors.brand}" },
          "button.solid.fg": { value: "{colors.brand.fg}" },
          "button.secondary.bg": { value: "{colors.secondary}" },
          "button.secondary.fg": { value: "{colors.secondary.fg}" },
          "card.surface": { value: "{colors.surface}" },
          "card.border": { value: "{colors.border}" },
          "input.border": { value: "{colors.border}" },
          "input.bg": { value: "{colors.surface}" },
        },
      },
      recipes: {
        button: {
          className: "btn",
          base: {
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "2",
            fontFamily: "body",
            fontWeight: "600",
            lineHeight: "1.2",
            cursor: "pointer",
            borderWidth: "2px",
            borderStyle: "solid",
            borderRadius: "md",
            transition:
              "background 0.15s ease, color 0.15s ease, border-color 0.15s ease, transform 0.15s ease",
            minHeight: "44px",
            px: "4",
            _focusVisible: {
              outline: "2px solid",
              outlineColor: "focus",
              outlineOffset: "2px",
            },
            _disabled: {
              opacity: 0.5,
              cursor: "not-allowed",
            },
          },
          variants: {
            variant: {
              solid: {
                bg: "button.solid.bg",
                color: "button.solid.fg",
                borderColor: "button.solid.bg",
                _hover: { filter: "brightness(1.05)" },
              },
              secondary: {
                bg: "button.secondary.bg",
                color: "button.secondary.fg",
                borderColor: "button.secondary.bg",
              },
              outline: {
                bg: "transparent",
                color: "brand",
                borderColor: "brand",
                _hover: { bg: "bg.muted" },
              },
              subtle: {
                bg: "bg.muted",
                color: "fg",
                borderColor: "transparent",
              },
            },
            size: {
              sm: { fontSize: "0.875rem", px: "3", minHeight: "40px" },
              md: { fontSize: "1rem", px: "4", minHeight: "44px" },
              lg: { fontSize: "1.125rem", px: "6", minHeight: "52px" },
            },
          },
          defaultVariants: {
            variant: "solid",
            size: "md",
          },
        },
        card: {
          className: "card",
          base: {
            bg: "card.surface",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "card.border",
            borderRadius: "lg",
            boxShadow: "card",
            p: "5",
          },
        },
        input: {
          className: "input",
          base: {
            width: "100%",
            minHeight: "44px",
            px: "3",
            fontFamily: "body",
            fontSize: "1rem",
            color: "fg",
            bg: "input.bg",
            borderWidth: "1px",
            borderStyle: "solid",
            borderColor: "input.border",
            borderRadius: "md",
            _focusVisible: {
              outline: "2px solid",
              outlineColor: "focus",
              outlineOffset: "1px",
            },
          },
        },
      },
    },
  },

  globalCss: {
    html: {
      scrollBehavior: "smooth",
    },
    body: {
      bg: "bg",
      color: "fg",
      fontFamily: "body",
      minHeight: "100dvh",
    },
    "a:focus-visible, button:focus-visible": {
      outline: "2px solid",
      outlineColor: "focus",
      outlineOffset: "2px",
    },
  },

  outdir: "styled-system",
});
