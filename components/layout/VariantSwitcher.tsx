"use client";

import { css } from "@/styled-system/css";
import { variants } from "@/lib/theme/variants";
import { useThemeVariant } from "./ThemeProvider";

const showSwitcher = process.env.NEXT_PUBLIC_SHOW_VARIANT_SWITCHER !== "false";

export function VariantSwitcher() {
  const { variant, setVariantId } = useThemeVariant();

  if (!showSwitcher) return null;

  return (
    <div
      role="region"
      aria-label="Theme variant preview"
      className={css({
        position: "sticky",
        top: 0,
        zIndex: 50,
        bg: "utility",
        color: "utility.fg",
        borderBottomWidth: "1px",
        borderBottomStyle: "solid",
        borderBottomColor: "border",
        boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
      })}
    >
      <div
        className={css({
          maxW: "72rem",
          mx: "auto",
          px: { base: "3", md: "6" },
          py: "2",
          display: "flex",
          flexDirection: "column",
          gap: "2",
        })}
      >
        <p
          className={css({
            fontSize: "0.75rem",
            opacity: 0.9,
            m: 0,
          })}
        >
          Head teacher preview — try a look: <strong>{variant.label}</strong> —{" "}
          {variant.blurb}
        </p>
        <div
          className={css({
            display: "flex",
            gap: "2",
            overflowX: "auto",
            pb: "1",
            WebkitOverflowScrolling: "touch",
          })}
        >
          {variants.map((v, index) => {
            const selected = v.id === variant.id;
            return (
              <button
                key={v.id}
                type="button"
                title={v.blurb}
                aria-pressed={selected}
                onClick={() => setVariantId(v.id)}
                className={css({
                  flexShrink: 0,
                  minH: "40px",
                  px: "3",
                  borderRadius: "md",
                  borderWidth: "2px",
                  borderStyle: "solid",
                  borderColor: selected ? "secondary" : "transparent",
                  bg: selected ? "brand" : "rgba(255,255,255,0.12)",
                  color: "utility.fg",
                  fontSize: "0.8rem",
                  fontWeight: "600",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                })}
              >
                {index + 1}. {v.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
