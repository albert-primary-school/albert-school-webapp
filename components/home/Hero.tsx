"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { css } from "@/styled-system/css";
import { school } from "@/lib/content/home";
import { placeholderAvatars, valueWords } from "@/lib/content/placeholders";
import { WaveDivider } from "@/components/layout/WaveDivider";
import { MottoFlow } from "./MottoFlow";

export function Hero() {
  const [valueIndex, setValueIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setValueIndex((i) => (i + 1) % valueWords.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div>
      <div
        className={css({
          position: "relative",
          minH: { base: "420px", md: "520px" },
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
          bg: "surface.muted",
        })}
      >
        <div
          aria-hidden
          className={[
            "albert-gradient-light-run",
            css({
              position: "absolute",
              inset: 0,
            }),
          ].join(" ")}
        />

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

        <div
          className={css({
            position: "relative",
            zIndex: 2,
            width: "100%",
            maxW: "72rem",
            mx: "auto",
            px: { base: "4", md: "6", xl: "8" },
            py: { base: "8", md: "10" },
          })}
        >
          <div
            className={css({
              display: "grid",
              gridTemplateColumns: { base: "1fr", md: "auto 1fr auto" },
              alignItems: "center",
              justifyItems: "center",
              gap: { base: "6", md: "8" },
            })}
          >
            {/* Left avatar (desktop) */}
            <div
              aria-hidden
              className={[
                "albert-glow-ring",
                css({
                  display: { base: "none", md: "block" },
                  width: { md: "144px", xl: "172px" },
                  height: { md: "144px", xl: "172px" },
                  aspectRatio: "1 / 1",
                  flexShrink: 0,
                }),
              ].join(" ")}
            >
              <div
                className={css({
                  position: "relative",
                  width: "100%",
                  height: "100%",
                  aspectRatio: "1 / 1",
                  borderRadius: "full",
                  overflow: "hidden",
                  bg: "white",
                })}
              >
                <Image
                  src={placeholderAvatars[0].src}
                  alt=""
                  fill
                  sizes="172px"
                  className={css({
                    objectFit: "cover",
                    objectPosition: "top center",
                  })}
                />
              </div>
            </div>

            {/* Centre crest + title + motto */}
            <div
              className={css({
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                gap: "4",
                width: "100%",
              })}
            >
              <div
                className={css({
                  width: { base: "112px", md: "140px" },
                  height: { base: "112px", md: "140px" },
                  aspectRatio: "1 / 1",
                  borderRadius: "full",
                  borderWidth: "5px",
                  borderStyle: "solid",
                  borderColor: "brand",
                  bg: "white",
                  display: "grid",
                  placeItems: "center",
                  boxShadow: "0 14px 36px rgba(20, 138, 60, 0.22)",
                  overflow: "hidden",
                  p: "3",
                  flexShrink: 0,
                })}
              >
                <Image
                  src="/albert-logo.png"
                  alt="Albert Primary School crest"
                  width={120}
                  height={120}
                  priority
                  className={css({
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                  })}
                />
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
              <MottoFlow />

              {/* Mobile pair of avatars */}
              <div
                aria-hidden
                className={css({
                  display: { base: "flex", md: "none" },
                  justifyContent: "center",
                  gap: "5",
                  mt: "2",
                })}
              >
                {placeholderAvatars.slice(0, 2).map((av) => (
                  <div
                    key={av.id}
                    className={[
                      "albert-glow-ring",
                      css({
                        width: "92px",
                        height: "92px",
                        aspectRatio: "1 / 1",
                        flexShrink: 0,
                      }),
                    ].join(" ")}
                  >
                    <div
                      className={css({
                        position: "relative",
                        width: "100%",
                        height: "100%",
                        aspectRatio: "1 / 1",
                        borderRadius: "full",
                        overflow: "hidden",
                        bg: "white",
                      })}
                    >
                      <Image
                        src={av.src}
                        alt=""
                        fill
                        sizes="92px"
                        className={css({
                          objectFit: "cover",
                          objectPosition: "top center",
                        })}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right avatar (desktop) */}
            <div
              aria-hidden
              className={[
                "albert-glow-ring",
                css({
                  display: { base: "none", md: "block" },
                  width: { md: "144px", xl: "172px" },
                  height: { md: "144px", xl: "172px" },
                  aspectRatio: "1 / 1",
                  flexShrink: 0,
                }),
              ].join(" ")}
            >
              <div
                className={css({
                  position: "relative",
                  width: "100%",
                  height: "100%",
                  aspectRatio: "1 / 1",
                  borderRadius: "full",
                  overflow: "hidden",
                  bg: "white",
                })}
              >
                <Image
                  src={placeholderAvatars[1].src}
                  alt=""
                  fill
                  sizes="172px"
                  className={css({
                    objectFit: "cover",
                    objectPosition: "top center",
                  })}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <WaveDivider />
    </div>
  );
}
