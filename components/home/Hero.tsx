"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { css } from "@/styled-system/css";
import { school, strapline } from "@/lib/content/home";
import { placeholderAvatars, valueWords } from "@/lib/content/placeholders";
import { WaveDivider } from "@/components/layout/WaveDivider";
import { useThemeVariant } from "@/components/layout/ThemeProvider";
import { MottoFlow } from "./MottoFlow";

const carouselSlides = [
  {
    id: "gradient",
    kind: "gradient" as const,
    label: "Colourful welcome",
  },
  {
    id: "avatars",
    kind: "avatars" as const,
    label: "Friends at Albert",
  },
  {
    id: "values",
    kind: "values" as const,
    label: "Our values",
  },
];

export function Hero() {
  const { variant } = useThemeVariant();
  const brandPanel = variant.heroStyle === "brandPanel";
  const carousel = variant.heroStyle === "carousel";
  const gradient = variant.heroStyle === "gradient";
  const banner = variant.heroStyle === "banner";
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [valueIndex, setValueIndex] = useState(0);

  useEffect(() => {
    if (!carousel || paused) return;
    const id = window.setInterval(() => {
      setSlide((s) => (s + 1) % carouselSlides.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [carousel, paused]);

  useEffect(() => {
    if (!variant.showValueOverlay) return;
    const id = window.setInterval(() => {
      setValueIndex((i) => (i + 1) % valueWords.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [variant.showValueOverlay]);

  const minHeight = banner
    ? { base: "280px", md: "340px" }
    : brandPanel
      ? { base: "420px", md: "520px" }
      : { base: "360px", md: "480px", xl: "540px" };

  return (
    <div>
      <div
        className={css({
          position: "relative",
          minH: minHeight,
          display: "flex",
          alignItems: brandPanel ? "center" : "flex-end",
          overflow: "hidden",
          bg: brandPanel ? "surface.muted" : undefined,
        })}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        {/* Background layers */}
        {!brandPanel || gradient || carousel ? (
          <div
            aria-hidden
            className={[
              gradient || carousel || !brandPanel ? "albert-gradient-run" : "",
              css({
                position: "absolute",
                inset: 0,
                opacity: brandPanel ? 0.35 : 1,
              }),
            ]
              .filter(Boolean)
              .join(" ")}
          />
        ) : (
          <div
            aria-hidden
            className={css({
              position: "absolute",
              inset: 0,
              bg: "surface.muted",
              backgroundImage:
                "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.8), transparent 45%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.55), transparent 40%)",
            })}
          />
        )}

        {/* Soft avatar watermarks (Coety-style) */}
        {brandPanel || carousel ? (
          <div
            aria-hidden
            className={css({
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              opacity: 0.18,
            })}
          >
            <Image
              src={placeholderAvatars[0].src}
              alt=""
              width={280}
              height={280}
              className={css({
                position: "absolute",
                left: { base: "-8%", md: "6%" },
                bottom: { base: "8%", md: "12%" },
                borderRadius: "full",
                objectFit: "cover",
              })}
            />
            <Image
              src={placeholderAvatars[1].src}
              alt=""
              width={260}
              height={260}
              className={css({
                position: "absolute",
                right: { base: "-6%", md: "8%" },
                top: { base: "10%", md: "14%" },
                borderRadius: "full",
                objectFit: "cover",
              })}
            />
          </div>
        ) : null}

        {/* Value word overlay */}
        {variant.showValueOverlay ? (
          <p
            aria-hidden
            className={[
              "albert-value-overlay",
              css({
                position: "absolute",
                left: "50%",
                top: "42%",
                transform: "translate(-50%, -50%)",
                m: 0,
                fontFamily: "display",
                fontWeight: "700",
                fontSize: { base: "3.5rem", md: "6rem", xl: "7.5rem" },
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                color: "transparent",
                opacity: 0.18,
                whiteSpace: "nowrap",
                pointerEvents: "none",
                userSelect: "none",
              }),
            ].join(" ")}
            style={{ WebkitTextStroke: "2px var(--color-brand)" }}
          >
            {valueWords[valueIndex]}
          </p>
        ) : null}

        {/* Foreground content */}
        <div
          className={css({
            position: "relative",
            zIndex: 1,
            width: "100%",
            maxW: "72rem",
            mx: "auto",
            px: { base: "4", md: "6", xl: "8" },
            py: { base: "8", md: "10" },
            display: "flex",
            flexDirection: "column",
            alignItems: brandPanel ? "center" : "flex-start",
            textAlign: brandPanel ? "center" : "left",
            gap: "4",
          })}
        >
          {brandPanel ? (
            <>
              <div
                className={css({
                  width: { base: "88px", md: "112px" },
                  height: { base: "88px", md: "112px" },
                  borderRadius: "full",
                  borderWidth: "5px",
                  borderStyle: "solid",
                  borderColor: "brand",
                  bg: "surface",
                  display: "grid",
                  placeItems: "center",
                  boxShadow: "card",
                  overflow: "hidden",
                })}
                aria-hidden
              >
                <span
                  className={css({
                    fontFamily: "display",
                    fontWeight: "700",
                    color: "brand",
                    fontSize: { base: "1.4rem", md: "1.7rem" },
                  })}
                >
                  AP
                </span>
              </div>
              <p
                className={css({
                  m: 0,
                  fontFamily: "display",
                  fontWeight: "700",
                  color: "brand",
                  letterSpacing: "0.02em",
                  fontSize: {
                    base: "2rem",
                    md: "3rem",
                    xl: "3.5rem",
                  },
                  lineHeight: "1.05",
                })}
              >
                {school.shortName}
              </p>
              {variant.showMottoFlow ? (
                <MottoFlow />
              ) : (
                <p
                  className={css({
                    color: "ink",
                    maxW: "36rem",
                    m: 0,
                  })}
                >
                  {strapline.en}
                </p>
              )}
            </>
          ) : (
            <>
              <p
                className={css({
                  color: banner || gradient || carousel ? "white" : "ink",
                  fontFamily: "display",
                  fontWeight: "700",
                  letterSpacing: "0.02em",
                  fontSize: banner
                    ? { base: "2rem", md: "3rem", xl: "3.4rem" }
                    : { base: "1.75rem", md: "2.5rem", xl: "3rem" },
                  lineHeight: "1.15",
                  maxW: "40rem",
                  textShadow:
                    banner || gradient || carousel
                      ? "0 2px 16px rgba(0,0,0,0.35)"
                      : undefined,
                  m: 0,
                })}
              >
                {strapline.en}
              </p>
              {variant.showMottoFlow ? (
                <div className={css({ width: "100%", maxW: "40rem" })}>
                  <MottoFlow compact />
                </div>
              ) : (
                <p
                  className={css({
                    color: "rgba(255,255,255,0.92)",
                    mt: "1",
                    mb: 0,
                    fontSize: { base: "1rem", md: "1.15rem" },
                    maxW: "36rem",
                  })}
                >
                  {strapline.cy}
                </p>
              )}
            </>
          )}

          {carousel ? (
            <div
              className={css({
                display: "flex",
                alignItems: "center",
                gap: "3",
                mt: "2",
              })}
            >
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() =>
                  setSlide(
                    (s) =>
                      (s - 1 + carouselSlides.length) % carouselSlides.length,
                  )
                }
                className={css({
                  minH: "44px",
                  minW: "44px",
                  borderRadius: "full",
                  borderWidth: "2px",
                  borderStyle: "solid",
                  borderColor: "white",
                  bg: "rgba(255,255,255,0.2)",
                  color: "white",
                  fontWeight: "700",
                  cursor: "pointer",
                })}
              >
                ‹
              </button>
              <p
                className={css({
                  m: 0,
                  color: "white",
                  fontWeight: "700",
                  textShadow: "0 1px 8px rgba(0,0,0,0.35)",
                })}
                aria-live="polite"
              >
                {carouselSlides[slide].label}
              </p>
              <button
                type="button"
                aria-label="Next slide"
                onClick={() => setSlide((s) => (s + 1) % carouselSlides.length)}
                className={css({
                  minH: "44px",
                  minW: "44px",
                  borderRadius: "full",
                  borderWidth: "2px",
                  borderStyle: "solid",
                  borderColor: "white",
                  bg: "rgba(255,255,255,0.2)",
                  color: "white",
                  fontWeight: "700",
                  cursor: "pointer",
                })}
              >
                ›
              </button>
            </div>
          ) : null}
        </div>
      </div>
      {variant.showWave ? <WaveDivider /> : null}
    </div>
  );
}
