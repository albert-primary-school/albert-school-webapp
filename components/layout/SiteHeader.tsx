"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { css } from "@/styled-system/css";
import {
  navItems,
  school,
  socialLinks,
  strapline,
  tickerItems,
  type SocialLink,
} from "@/lib/content/home";
import { Container } from "./Container";
import { NewsTicker } from "./NewsTicker";

function SocialIcon({ id }: { id: SocialLink["id"] }) {
  switch (id) {
    case "facebook":
      return (
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V21h3.3z" />
        </svg>
      );
    case "twitter":
      return (
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}

const navColorMap: Record<string, string> = {
  nav1: "var(--color-nav-1)",
  nav2: "var(--color-nav-2)",
  nav3: "var(--color-nav-3)",
  nav4: "var(--color-nav-4)",
  nav5: "var(--color-nav-5)",
  nav6: "var(--color-nav-6)",
};

/** Light pills (orange/amber) need dark ink text for WCAG AA contrast. */
const navFgMap: Record<string, string> = {
  nav1: "#ffffff",
  nav2: "#ffffff",
  nav3: "var(--color-ink)",
  nav4: "var(--color-ink)",
  nav5: "#ffffff",
  nav6: "#ffffff",
};

export function SiteNav({
  centered = false,
  navId = "site-nav",
}: {
  centered?: boolean;
  navId?: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div
      className={css({
        width: "100%",
      })}
    >
      <div
        className={css({
          display: { base: "flex", lg: "none" },
          justifyContent: centered ? "center" : "flex-end",
        })}
      >
        <button
          type="button"
          className={css({
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "2",
            minH: "44px",
            px: "5",
            py: "2.5",
            borderRadius: "md",
            borderWidth: "2px",
            borderStyle: "solid",
            borderColor: "brand",
            bg: "surface",
            color: "brand",
            fontWeight: "700",
            fontSize: "0.95rem",
            cursor: "pointer",
            boxShadow: "0 4px 10px rgba(26, 31, 46, 0.1)",
            transition:
              "transform 0.18s ease, background-color 0.18s ease, color 0.18s ease, box-shadow 0.18s ease",
            _hover: {
              bg: "brand",
              color: "brand.fg",
              transform: "translateY(-2px) scale(1.04)",
              boxShadow: "0 10px 22px rgba(26, 31, 46, 0.2)",
            },
            _active: {
              transform: "translateY(0) scale(0.98)",
            },
          })}
          aria-expanded={open}
          aria-controls={navId}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden>{open ? "✕" : "☰"}</span>
          <span>{open ? "Close" : "Menu"}</span>
        </button>
      </div>

      {/* Desktop inline pill navigation (lg+) */}
      <nav
        id={navId}
        aria-label="Primary"
        className={css({
          display: { base: "none", lg: "block" },
        })}
      >
        <ul
          className={css({
            listStyle: "none",
            display: "flex",
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: centered ? "center" : "flex-start",
            gap: "2",
            m: 0,
            p: 0,
          })}
        >
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={css({
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  minH: "40px",
                  px: "4",
                  borderRadius: "full",
                  fontWeight: "700",
                  fontSize: "0.88rem",
                  letterSpacing: "0.02em",
                  boxShadow: "0 3px 0 rgba(0,0,0,0.14)",
                  transition:
                    "transform 0.18s ease, filter 0.18s ease, box-shadow 0.18s ease",
                  _hover: {
                    transform: "translateY(-2px) scale(1.04)",
                    filter: "brightness(1.08)",
                    boxShadow: "0 8px 18px rgba(0,0,0,0.18)",
                  },
                })}
                style={{
                  backgroundColor: navColorMap[item.colorToken],
                  color: navFgMap[item.colorToken],
                }}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile/tablet full-screen overlay menu (< lg) */}
      {open && typeof document !== "undefined"
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              className={`albert-nav-dropdown ${css({
                display: { base: "flex", lg: "none" },
                flexDirection: "column",
                position: "fixed",
                inset: 0,
                zIndex: 100,
                bg: "rgba(255, 255, 255, 0.98)",
                backdropFilter: "blur(14px)",
                overflowY: "auto",
              })}`}
            >
              <div
                className={css({
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "3",
                  px: "5",
                  py: "4",
                  borderBottomWidth: "1px",
                  borderBottomStyle: "solid",
                  borderBottomColor: "border",
                  bg: "surface.muted",
                })}
              >
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className={css({
                    display: "flex",
                    alignItems: "center",
                    gap: "2.5",
                    textDecoration: "none",
                  })}
                >
                  <div
                    className={css({
                      width: "40px",
                      height: "40px",
                      borderRadius: "full",
                      bg: "white",
                      p: "1",
                      borderWidth: "2px",
                      borderStyle: "solid",
                      borderColor: "brand",
                      display: "grid",
                      placeItems: "center",
                      overflow: "hidden",
                      flexShrink: 0,
                    })}
                  >
                    <Image
                      src="/albert-logo.png"
                      alt="Albert Primary School crest"
                      width={32}
                      height={32}
                      className={css({
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                      })}
                    />
                  </div>
                  <span
                    className={css({
                      fontFamily: "display",
                      fontWeight: "700",
                      fontSize: "1.6rem",
                      color: "brand",
                      lineHeight: "1.1",
                    })}
                  >
                    {school.name}
                  </span>
                </Link>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close navigation menu"
                  className={css({
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "2",
                    minH: "44px",
                    px: "4",
                    py: "2",
                    borderRadius: "md",
                    borderWidth: "2px",
                    borderStyle: "solid",
                    borderColor: "brand",
                    bg: "brand",
                    color: "brand.fg",
                    fontWeight: "700",
                    fontSize: "0.95rem",
                    cursor: "pointer",
                  })}
                >
                  <span aria-hidden>✕</span>
                  <span>Close</span>
                </button>
              </div>

              <nav
                aria-label="Primary mobile"
                className={css({
                  flex: "1 1 auto",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  px: "5",
                  py: "6",
                })}
              >
                <ul
                  className={css({
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: "3",
                    width: "100%",
                    maxW: "26rem",
                    mx: "auto",
                    m: 0,
                    p: 0,
                  })}
                >
                  {navItems.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className={css({
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          minH: "50px",
                          px: "5",
                          borderRadius: "full",
                          fontWeight: "700",
                          fontSize: "1.05rem",
                          letterSpacing: "0.02em",
                          boxShadow: "0 4px 0 rgba(0,0,0,0.14)",
                          transition:
                            "transform 0.18s ease, filter 0.18s ease, box-shadow 0.18s ease",
                          _hover: {
                            transform: "translateY(-2px)",
                            filter: "brightness(1.06)",
                            boxShadow: "0 8px 18px rgba(0,0,0,0.18)",
                          },
                        })}
                        style={{
                          backgroundColor: navColorMap[item.colorToken],
                          color: navFgMap[item.colorToken],
                        }}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}

export function SiteHeader({
  variant = "default",
}: {
  variant?: "default" | "tickerOnly";
} = {}) {
  return (
    <header>
      <div
        className={css({
          bg: "utility",
          color: "utility.fg",
          py: "2",
          fontSize: { base: "0.82rem", md: "0.88rem" },
        })}
      >
        <Container
          className={css({
            display: "flex",
            flexDirection: { base: "column", md: "row" },
            gap: { base: "1.5", md: "4" },
            justifyContent: "space-between",
            alignItems: { base: "stretch", md: "center" },
            minW: 0,
          })}
        >
          <NewsTicker items={tickerItems} />

          <div
            className={css({
              display: "flex",
              alignItems: "center",
              justifyContent: { base: "space-between", md: "flex-end" },
              gap: "3",
              flexShrink: 0,
            })}
          >
            <div
              className={css({
                display: "flex",
                alignItems: "center",
                gap: "2",
              })}
            >
              {socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  aria-label={social.label}
                  title={social.label}
                  target={social.external ? "_blank" : undefined}
                  rel={social.external ? "noopener noreferrer" : undefined}
                  className={css({
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "36px",
                    height: "36px",
                    minW: "36px",
                    minH: "36px",
                    flexShrink: 0,
                    borderRadius: "full",
                    color: "utility.fg",
                    bg: "rgba(255, 255, 255, 0.12)",
                    transition:
                      "background-color 0.15s ease, transform 0.15s ease",
                    _hover: {
                      bg: "rgba(255, 255, 255, 0.24)",
                      transform: "translateY(-1px)",
                    },
                    _focusVisible: {
                      outline: "2px solid",
                      outlineColor: "secondary",
                      outlineOffset: "2px",
                    },
                  })}
                >
                  <SocialIcon id={social.id} />
                </a>
              ))}
            </div>

            <a
              href={school.phoneHref}
              className={css({
                color: "utility.fg",
                fontWeight: "700",
                whiteSpace: "nowrap",
                textDecoration: "none",
                _hover: {
                  textDecoration: "underline",
                  textUnderlineOffset: "3px",
                },
                _focusVisible: {
                  outline: "2px solid",
                  outlineColor: "secondary",
                  outlineOffset: "2px",
                  borderRadius: "sm",
                },
              })}
            >
              Tel: {school.phone}
            </a>
          </div>
        </Container>
      </div>

      {variant === "default" ? (
        <div
          className={css({
            borderBottomWidth: "1px",
            borderBottomStyle: "solid",
            borderBottomColor: "border",
            py: { base: "4", md: "5" },
          })}
          style={{
            backgroundColor: "var(--color-header-bg, var(--color-surface))",
          }}
        >
          <Container>
            <div
              className={css({
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "4",
                mb: { base: "4", lg: "5" },
              })}
            >
              <Link
                href="/"
                className={css({
                  display: "flex",
                  alignItems: "center",
                  gap: "3",
                  textDecoration: "none",
                })}
              >
                <div
                  className={css({
                    width: "56px",
                    height: "56px",
                    aspectRatio: "1 / 1",
                    borderRadius: "full",
                    bg: "white",
                    p: "1.5",
                    boxShadow: "0 4px 12px rgba(26, 31, 46, 0.12)",
                    flexShrink: 0,
                    display: "grid",
                    placeItems: "center",
                    overflow: "hidden",
                  })}
                >
                  <Image
                    src="/albert-logo.png"
                    alt="Albert Primary School crest"
                    width={48}
                    height={48}
                    className={css({
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                    })}
                  />
                </div>
                <div>
                  <p
                    className={css({
                      fontFamily: "display",
                      fontWeight: "700",
                      letterSpacing: "0.02em",
                      fontSize: { base: "1.45rem", md: "2.3rem", xl: "2.7rem" },
                      color: "brand",
                      m: 0,
                      lineHeight: "1.1",
                    })}
                  >
                    {school.name}
                  </p>
                  <p
                    className={css({
                      color: "muted",
                      mt: "1",
                      mb: 0,
                      fontSize: "0.9rem",
                    })}
                  >
                    {strapline.cue}
                  </p>
                </div>
              </Link>
            </div>

            <SiteNav />
          </Container>
        </div>
      ) : null}
    </header>
  );
}
