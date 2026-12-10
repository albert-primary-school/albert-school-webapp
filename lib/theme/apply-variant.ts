import { getVariant, type VariantId } from "./variants";

export function applyVariantToElement(
  element: HTMLElement,
  variantId: VariantId | string,
) {
  const variant = getVariant(variantId);
  element.dataset.theme = variant.id;
  element.dataset.layoutMode = variant.layoutMode;
  element.dataset.navPattern = variant.navPattern;
  element.dataset.heroStyle = variant.heroStyle;
  element.dataset.density = variant.density;
  element.dataset.strapline = variant.straplineLayout;
  element.dataset.brandScale = variant.brandScale;
  element.dataset.showWave = variant.showWave ? "true" : "false";
  element.dataset.motion = variant.motion;
  element.dataset.frameStyle = variant.frameStyle;
  element.dataset.fontPair = variant.fontPair;
  element.dataset.showMottoFlow = variant.showMottoFlow ? "true" : "false";
  element.dataset.showValueOverlay = variant.showValueOverlay
    ? "true"
    : "false";

  for (const [key, value] of Object.entries(variant.vars)) {
    element.style.setProperty(key, value);
  }

  // Point semantic font vars at the loaded next/font families
  if (variant.fontPair === "hand") {
    element.style.setProperty(
      "--font-display",
      "var(--font-display-hand), var(--font-display-playful), system-ui, sans-serif",
    );
  } else if (variant.fontPair === "rounded") {
    element.style.setProperty(
      "--font-display",
      "var(--font-display-rounded), system-ui, sans-serif",
    );
  } else {
    element.style.setProperty(
      "--font-display",
      "var(--font-display-playful), system-ui, sans-serif",
    );
  }
}

export const VARIANT_STORAGE_KEY = "albert-theme-variant";
