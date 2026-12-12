"use client";

import Link from "next/link";
import { css } from "@/styled-system/css";
import { school, updates } from "@/lib/content/home";
import { Container } from "@/components/layout/Container";

type Props = {
  showHighlightBars?: boolean;
  scene?: "campus" | "classroom" | "playground";
};

const highlightBars = [
  { label: "Belonging", percent: 96, color: "#CF007A" },
  { label: "Growing", percent: 94, color: "#EA0035" },
  { label: "Succeeding", percent: 97, color: "#F36C21" },
  { label: "Wellbeing", percent: 95, color: "#3A9F00" },
  { label: "Community", percent: 98, color: "#36499E" },
] as const;

const cardColumns = [
  {
    id: "newsletters",
    header: "Newsletters",
    items: [
      {
        title: "Newsletter — 4th December 2026",
        sub: "Latest school news & dates",
      },
      {
        title: "Newsletter — 20th November 2026",
        sub: "Autumn term highlights",
      },
      { title: "Newsletter — 6th November 2026", sub: "Parent & PTA updates" },
    ],
    href: "/news-info",
    cta: "View school newsletters",
  },
  {
    id: "dates-payments",
    header: "Parent Info & Dates",
    items: [
      {
        title: "ParentPay Online Payments",
        sub: "Dinners, trips & music fees",
      },
      { title: "Termly Information Sheets", sub: "Nursery through Year 6" },
      { title: "School Menu & Admissions", sub: "Vale of Glamorgan guidance" },
    ],
    href: "/information-for-parents",
    cta: "Browse parent information",
  },
  {
    id: "community",
    header: "Community & Social",
    items: [
      {
        title: `Instagram ${school.instagramHandle}`,
        sub: "Follow school life & updates",
      },
      { title: updates[2].title, sub: updates[2].body },
    ],
    href: school.instagramHref,
    external: true,
    cta: "Follow us on Instagram",
  },
];

export function CoetyFloatingShowcase({
  showHighlightBars = false,
  scene = "campus",
}: Props) {
  const bgUrl =
    scene === "playground"
      ? "/placeholders/scene-playground.svg"
      : scene === "classroom"
        ? "/placeholders/scene-classroom.svg"
        : "/placeholders/scene-campus.svg";

  return (
    <section aria-label="Featured school updates">
      <div
        className={[
          "albert-parallax-bg",
          css({
            position: "relative",
            pt: { base: "6", md: "8" },
            pb: { base: "20", md: "28" },
            overflowX: "clip",
            overflowY: "visible",
          }),
        ].join(" ")}
        style={{ backgroundImage: `url('${bgUrl}')` }}
      >
        {/* Subtle dark tint so floating white cards pop */}
        <div
          aria-hidden
          className={css({
            position: "absolute",
            inset: 0,
            bg: "rgba(26, 31, 46, 0.28)",
          })}
        />

        <Container
          className={css({
            position: "relative",
            zIndex: 3,
            mt: { base: "-12", md: "-20" },
          })}
        >
          <div
            className={css({
              display: "grid",
              gap: { base: "5", md: "6" },
              gridTemplateColumns: { base: "1fr", md: "repeat(3, 1fr)" },
              alignItems: "stretch",
            })}
          >
            {cardColumns.map((col) => (
              <article
                key={col.id}
                className={css({
                  bg: "rgba(255, 255, 255, 0.96)",
                  borderRadius: "md",
                  overflow: "hidden",
                  boxShadow: "0 18px 40px rgba(15, 23, 42, 0.24)",
                  display: "flex",
                  flexDirection: "column",
                  transition: "transform 0.22s ease, box-shadow 0.22s ease",
                  _hover: {
                    transform: "translateY(-6px)",
                    boxShadow: "0 24px 48px rgba(15, 23, 42, 0.3)",
                  },
                })}
              >
                <div
                  className={css({
                    bg: "brand",
                    color: "brand.fg",
                    py: "3.5",
                    px: "4",
                    textAlign: "center",
                    fontFamily: "display",
                    fontWeight: "700",
                    fontSize: "1.2rem",
                    letterSpacing: "0.02em",
                  })}
                >
                  {col.header}
                </div>
                <div
                  className={css({
                    p: "5",
                    flex: "1",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "4",
                    textAlign: "center",
                  })}
                >
                  <ul
                    className={css({
                      listStyle: "none",
                      m: 0,
                      p: 0,
                      display: "grid",
                      gap: "3.5",
                    })}
                  >
                    {col.items.map((item) => (
                      <li key={item.title}>
                        <p
                          className={css({
                            m: 0,
                            fontWeight: "700",
                            color: "ink",
                            fontSize: "0.95rem",
                            lineHeight: "1.3",
                          })}
                        >
                          {item.title}
                        </p>
                        <p
                          className={css({
                            m: 0,
                            mt: "0.5",
                            color: "muted",
                            fontSize: "0.82rem",
                          })}
                        >
                          {item.sub}
                        </p>
                      </li>
                    ))}
                  </ul>
                  <div>
                    {col.external ? (
                      <a
                        href={col.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={css({
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          minH: "40px",
                          px: "6",
                          borderRadius: "sm",
                          bg: "brand",
                          color: "brand.fg",
                          fontWeight: "700",
                          fontSize: "0.9rem",
                          transition: "transform 0.16s ease, filter 0.16s ease",
                          _hover: {
                            filter: "brightness(1.1)",
                            transform: "scale(1.04)",
                          },
                        })}
                      >
                        {col.cta}
                      </a>
                    ) : (
                      <Link
                        href={col.href}
                        className={css({
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          minH: "40px",
                          px: "6",
                          borderRadius: "sm",
                          bg: "brand",
                          color: "brand.fg",
                          fontWeight: "700",
                          fontSize: "0.9rem",
                          transition: "transform 0.16s ease, filter 0.16s ease",
                          _hover: {
                            filter: "brightness(1.1)",
                            transform: "scale(1.04)",
                          },
                        })}
                      >
                        {col.cta}
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>

        {/* Arching upward curved wave (Coety-style) */}
        <div
          aria-hidden
          className={css({
            position: "absolute",
            left: 0,
            right: 0,
            bottom: "-1px",
            lineHeight: 0,
            zIndex: 2,
          })}
        >
          <svg
            viewBox="0 0 1440 110"
            preserveAspectRatio="none"
            className={css({
              display: "block",
              width: "100%",
              height: { base: "56px", md: "88px" },
            })}
          >
            <path
              d="M0,78 Q520,0 1040,56 T1440,68 L1440,110 L0,110 Z"
              fill="var(--color-brand)"
            />
            <path
              d="M0,92 Q520,16 1040,70 T1440,82 L1440,110 L0,110 Z"
              fill="var(--color-surface)"
            />
          </svg>
        </div>
      </div>

      {/* Optional colourful horizontal bars below the arching wave */}
      {showHighlightBars ? (
        <div
          className={css({
            bg: "surface",
            py: { base: "10", md: "12" },
          })}
        >
          <Container>
            <h2
              className={css({
                fontFamily: "display",
                textAlign: "center",
                fontSize: { base: "1.6rem", md: "2.1rem" },
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "ink",
                mb: "6",
              })}
            >
              Our School Values
            </h2>
            <div
              className={css({
                maxW: "44rem",
                mx: "auto",
                display: "grid",
                gap: "3.5",
              })}
            >
              {highlightBars.map((bar) => (
                <div
                  key={bar.label}
                  className={css({
                    display: "grid",
                    gridTemplateColumns: {
                      base: "105px 1fr 48px",
                      md: "130px 1fr 56px",
                    },
                    alignItems: "center",
                    gap: "4",
                  })}
                >
                  <span
                    className={css({
                      fontFamily: "display",
                      fontWeight: "700",
                      fontSize: "0.95rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.04em",
                      color: "ink",
                      textAlign: "right",
                    })}
                  >
                    {bar.label}
                  </span>
                  <div
                    className={css({
                      height: "14px",
                      borderRadius: "full",
                      bg: "surface.muted",
                      overflow: "hidden",
                    })}
                  >
                    <div
                      className={css({
                        height: "100%",
                        borderRadius: "full",
                      })}
                      style={{
                        width: `${bar.percent}%`,
                        backgroundColor: bar.color,
                      }}
                    />
                  </div>
                  <span
                    className={css({
                      fontFamily: "display",
                      fontWeight: "700",
                      fontSize: "0.95rem",
                      color: "muted",
                    })}
                  >
                    {bar.percent}%
                  </span>
                </div>
              ))}
            </div>
          </Container>
        </div>
      ) : null}
    </section>
  );
}
