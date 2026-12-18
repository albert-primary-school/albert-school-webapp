"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { css } from "@/styled-system/css";
import { school, strapline } from "@/lib/content/home";
import {
  heroCarouselSlides,
  valueWords,
  type HeroCarouselSlide,
} from "@/lib/content/placeholders";
import { Container } from "@/components/layout/Container";
import { SiteNav } from "@/components/layout/SiteHeader";

const slideFrame = css({
  position: "absolute",
  inset: 0,
  transition: "opacity 0.9s ease-in-out",
});

// Photos sit below the frosted header so the whole picture, including the head, stays visible.
const photoFrame = css({
  position: "absolute",
  left: 0,
  right: 0,
  bottom: 0,
  top: { base: "300px", md: "320px" },
  transition: "opacity 0.9s ease-in-out",
});

const coverFit = css({
  objectFit: "cover",
  objectPosition: "center",
});

const containFit = css({
  objectFit: "contain",
  objectPosition: "center",
});

export function Hero({ slides }: { slides?: readonly HeroCarouselSlide[] }) {
  const carouselSlides =
    slides && slides.length > 0 ? slides : heroCarouselSlides;
  const slideKey = carouselSlides.map((slide) => slide.id).join("|");
  const [slideIndex, setSlideIndex] = useState(0);
  const [seenSlideKey, setSeenSlideKey] = useState(slideKey);
  if (seenSlideKey !== slideKey) {
    setSeenSlideKey(slideKey);
    setSlideIndex(0);
  }
  const [valueIndex, setValueIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches || paused) {
      return;
    }

    const slideTimer = window.setInterval(() => {
      setSlideIndex((i) => (i + 1) % carouselSlides.length);
    }, 5200);

    return () => window.clearInterval(slideTimer);
  }, [paused, carouselSlides.length]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      return;
    }

    const wordTimer = window.setInterval(() => {
      setValueIndex((i) => (i + 1) % valueWords.length);
    }, 3200);

    return () => window.clearInterval(wordTimer);
  }, []);

  const goPrev = () => {
    setSlideIndex(
      (i) => (i - 1 + carouselSlides.length) % carouselSlides.length,
    );
  };

  const goNext = () => {
    setSlideIndex((i) => (i + 1) % carouselSlides.length);
  };

  return (
    <section
      aria-label="Albert Primary School hero showcase"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className={css({
        position: "relative",
        minH: { base: "540px", md: "660px", xl: "740px" },
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "hidden",
        bg: "utility",
      })}
    >
      {/* Full-bleed illustrated school-kid background carousel */}
      <div
        aria-roledescription="carousel"
        aria-label={
          carouselSlides.some((slide) => slide.fit === "contain")
            ? "School photographs"
            : "School life illustrations"
        }
        className={css({
          position: "absolute",
          inset: 0,
          zIndex: 0,
        })}
      >
        {carouselSlides.map((slide, idx) => {
          const active = idx === slideIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!active}
              className={slide.fit === "contain" ? photoFrame : slideFrame}
              style={{ opacity: active ? 1 : 0 }}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                unoptimized
                priority={idx === 0}
                className={slide.fit === "contain" ? containFit : coverFit}
              />
            </div>
          );
        })}
      </div>

      {/* Coety-style full-width translucent frosted top overlay with curved Albert green bottom border */}
      <div
        className={css({
          position: "relative",
          zIndex: 10,
          width: "100%",
        })}
      >
        <div
          className={css({
            bg: "rgba(255, 255, 255, 0.88)",
            backdropFilter: "blur(8px)",
            pt: { base: "4", md: "5" },
            pb: { base: "3", md: "4" },
          })}
        >
          <Container>
            {/* Top row: colourful pill nav */}
            <div className={css({ mb: { base: "4", md: "5" } })}>
              <SiteNav centered navId="hero-site-nav" />
            </div>

            {/* Centre: Albert Primary School crest + lockup + bilingual motto */}
            <div
              className={css({
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "2",
                maxW: "52rem",
                mx: "auto",
              })}
            >
              <div
                className={css({
                  display: "flex",
                  flexDirection: { base: "column", sm: "row" },
                  alignItems: "center",
                  justifyContent: "center",
                  gap: { base: "2.5", sm: "4" },
                })}
              >
                <div
                  className={css({
                    width: { base: "80px", md: "96px" },
                    height: { base: "80px", md: "96px" },
                    aspectRatio: "1 / 1",
                    borderRadius: "full",
                    borderWidth: "4px",
                    borderStyle: "solid",
                    borderColor: "brand",
                    bg: "white",
                    display: "grid",
                    placeItems: "center",
                    boxShadow: "0 10px 26px rgba(18, 128, 56, 0.22)",
                    overflow: "hidden",
                    p: "2",
                    flexShrink: 0,
                  })}
                >
                  <Image
                    src="/albert-logo.png"
                    alt="Albert Primary School crest"
                    width={84}
                    height={84}
                    priority
                    className={css({
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                    })}
                  />
                </div>
                <h1
                  className={css({
                    m: 0,
                    fontFamily: "display",
                    fontWeight: "700",
                    color: "brand",
                    letterSpacing: "0.02em",
                    fontSize: { base: "2.1rem", md: "3.1rem", xl: "3.5rem" },
                    lineHeight: "1.04",
                  })}
                >
                  {school.name}
                </h1>
              </div>

              <p
                className={css({
                  m: 0,
                  fontWeight: "800",
                  color: "ink",
                  fontSize: { base: "0.98rem", md: "1.15rem" },
                  lineHeight: "1.3",
                })}
              >
                {strapline.en}
              </p>
              <p
                lang="cy"
                className={css({
                  m: 0,
                  fontWeight: "700",
                  color: "brand",
                  fontSize: { base: "0.86rem", md: "0.98rem" },
                  lineHeight: "1.3",
                })}
              >
                {strapline.cy}
              </p>
            </div>
          </Container>
        </div>

        {/* Full-width swooping downward SVG curve with bold Albert green border stroke */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 84"
          preserveAspectRatio="none"
          className={css({
            display: "block",
            width: "100%",
            height: { base: "42px", md: "64px" },
            mt: "-1px",
          })}
        >
          <path
            d="M0,0 L1440,0 L1440,18 Q720,86 0,18 Z"
            fill="rgba(255, 255, 255, 0.88)"
          />
          <path
            d="M0,18 Q720,86 1440,18"
            fill="none"
            stroke="var(--color-brand)"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Lower visible carousel area: cycling value word, scroll chevron, and carousel controls */}
      <div
        className={css({
          position: "relative",
          zIndex: 2,
          width: "100%",
          pt: { base: "8", md: "12" },
          pb: { base: "20", md: "28" },
        })}
      >
        <Container>
          <div
            className={css({
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: "3",
            })}
          >
            <p
              aria-live="polite"
              className={css({
                m: 0,
                display: "inline-flex",
                alignItems: "center",
                gap: "3",
                fontFamily: "display",
                fontWeight: "700",
                fontSize: { base: "2rem", md: "2.8rem" },
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "white",
                textShadow: "0 3px 14px rgba(15, 42, 24, 0.65)",
                borderBottomWidth: "2px",
                borderBottomStyle: "solid",
                borderBottomColor: "rgba(255, 255, 255, 0.78)",
                pb: "1",
              })}
            >
              <span aria-hidden="true">&ndash;</span>
              <span>{valueWords[valueIndex]}</span>
              <span aria-hidden="true">&ndash;</span>
            </p>

            {/* Subtle downward scroll chevron */}
            <span
              aria-hidden="true"
              className={css({
                display: "inline-flex",
                color: "white",
                opacity: 0.9,
                filter: "drop-shadow(0 2px 6px rgba(15, 42, 24, 0.5))",
              })}
            >
              <svg
                width="28"
                height="18"
                viewBox="0 0 28 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 4l10 10L24 4" />
              </svg>
            </span>

            {/* Accessible prev/next + slide indicator controls */}
            <div
              className={css({
                display: "flex",
                alignItems: "center",
                gap: "3",
                mt: "1",
              })}
            >
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous hero slide"
                className={css({
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "34px",
                  height: "34px",
                  borderRadius: "full",
                  borderWidth: "1px",
                  borderStyle: "solid",
                  borderColor: "rgba(255, 255, 255, 0.55)",
                  bg: "rgba(15, 92, 44, 0.72)",
                  color: "white",
                  cursor: "pointer",
                  transition:
                    "background-color 0.15s ease, transform 0.15s ease",
                  _hover: {
                    bg: "brand",
                    transform: "scale(1.06)",
                  },
                  _focusVisible: {
                    outline: "2px solid",
                    outlineColor: "secondary",
                    outlineOffset: "2px",
                  },
                })}
              >
                <span aria-hidden="true">&#8249;</span>
              </button>

              <div
                role="tablist"
                aria-label="Choose hero slide"
                className={css({
                  display: "flex",
                  alignItems: "center",
                  gap: "2",
                })}
              >
                {carouselSlides.map((slide, idx) => {
                  const active = idx === slideIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Show slide ${idx + 1}: ${slide.caption}`}
                      onClick={() => setSlideIndex(idx)}
                      className={css({
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "28px",
                        height: "28px",
                        minW: "28px",
                        minH: "28px",
                        p: "0",
                        borderRadius: "full",
                        border: "none",
                        cursor: "pointer",
                        bg: "transparent",
                        transition: "all 0.2s ease",
                        _focusVisible: {
                          outline: "2px solid",
                          outlineColor: "secondary",
                          outlineOffset: "2px",
                        },
                      })}
                    >
                      <span
                        aria-hidden="true"
                        className={css({
                          display: "block",
                          width: active ? "24px" : "10px",
                          height: "10px",
                          borderRadius: "full",
                          transition: "all 0.2s ease",
                        })}
                        style={{
                          backgroundColor: active
                            ? "var(--color-secondary)"
                            : "rgba(255, 255, 255, 0.72)",
                        }}
                      />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next hero slide"
                className={css({
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "34px",
                  height: "34px",
                  borderRadius: "full",
                  borderWidth: "1px",
                  borderStyle: "solid",
                  borderColor: "rgba(255, 255, 255, 0.55)",
                  bg: "rgba(15, 92, 44, 0.72)",
                  color: "white",
                  cursor: "pointer",
                  transition:
                    "background-color 0.15s ease, transform 0.15s ease",
                  _hover: {
                    bg: "brand",
                    transform: "scale(1.06)",
                  },
                  _focusVisible: {
                    outline: "2px solid",
                    outlineColor: "secondary",
                    outlineOffset: "2px",
                  },
                })}
              >
                <span aria-hidden="true">&#8250;</span>
              </button>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
