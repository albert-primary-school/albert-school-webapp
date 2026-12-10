"use client";

import { useState } from "react";
import Link from "next/link";
import { css } from "@/styled-system/css";
import { navItems, school, strapline } from "@/lib/content/home";
import { Container } from "./Container";
import { useThemeVariant } from "./ThemeProvider";

const navColorMap: Record<string, string> = {
  nav1: "var(--color-nav-1)",
  nav2: "var(--color-nav-2)",
  nav3: "var(--color-nav-3)",
  nav4: "var(--color-nav-4)",
  nav5: "var(--color-nav-5)",
  nav6: "var(--color-nav-6)",
};

export function SiteHeader() {
  const { variant } = useThemeVariant();
  const [open, setOpen] = useState(false);
  const isColorBlocks = variant.navPattern === "colorBlocks";
  const isUtilityFirst = variant.navPattern === "utilityFirst";
  const brandLarge = variant.brandScale === "large";

  return (
    <header>
      <div
        className={css({
          bg: "utility",
          color: "utility.fg",
          py: isUtilityFirst ? "3" : "2",
          fontSize: { base: "0.85rem", md: "0.9rem" },
        })}
      >
        <Container
          className={css({
            display: "flex",
            flexWrap: "wrap",
            gap: "3",
            justifyContent: "space-between",
            alignItems: "center",
          })}
        >
          <a
            href={school.instagramHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram {school.instagramHandle}
          </a>
          <div className={css({ display: "flex", gap: "4", flexWrap: "wrap" })}>
            <a href={school.phoneHref}>Tel: {school.phone}</a>
            {isUtilityFirst ? (
              <a href={school.emailHref}>{school.email}</a>
            ) : null}
          </div>
        </Container>
      </div>

      <div
        className={css({
          bg: "surface",
          borderBottomWidth: "1px",
          borderBottomStyle: "solid",
          borderBottomColor: "border",
          py: { base: "4", md: "5" },
        })}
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
            <div>
              <p
                className={css({
                  fontFamily: "display",
                  fontWeight: "700",
                  letterSpacing: "0.02em",
                  fontSize: brandLarge
                    ? { base: "1.6rem", md: "2.4rem", xl: "2.8rem" }
                    : { base: "1.25rem", md: "1.6rem", xl: "1.85rem" },
                  color: "brand",
                  m: 0,
                  lineHeight: "1.1",
                })}
              >
                {school.name}
              </p>
              {variant.navPattern !== "minimal" ? (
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
              ) : null}
            </div>

            <button
              type="button"
              className={css({
                display: { base: "inline-flex", lg: "none" },
                alignItems: "center",
                justifyContent: "center",
                minH: "44px",
                minW: "44px",
                borderRadius: "md",
                borderWidth: "2px",
                borderStyle: "solid",
                borderColor: "brand",
                bg: "surface",
                color: "brand",
                fontWeight: "700",
                cursor: "pointer",
              })}
              aria-expanded={open}
              aria-controls="site-nav"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>

          <nav
            id="site-nav"
            aria-label="Primary"
            className={css({
              display: { base: open ? "block" : "none", lg: "block" },
            })}
          >
            <ul
              className={css({
                listStyle: "none",
                display: "flex",
                flexDirection: { base: "column", lg: "row" },
                flexWrap: "wrap",
                gap: isColorBlocks ? "2" : { base: "1", lg: "1" },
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
                      minH: "44px",
                      px: { base: "3", lg: "4" },
                      borderRadius: isColorBlocks ? "md" : "sm",
                      fontWeight: "700",
                      fontSize: { base: "0.95rem", lg: "0.9rem" },
                      letterSpacing: "0.02em",
                      textTransform: isColorBlocks ? "none" : "uppercase",
                      color: isColorBlocks ? "white" : "brand",
                      bg: isColorBlocks
                        ? undefined
                        : variant.navPattern === "minimal"
                          ? "transparent"
                          : "bg.muted",
                      boxShadow: isColorBlocks
                        ? "0 4px 0 rgba(0,0,0,0.12)"
                        : undefined,
                      transition:
                        "transform 0.18s ease, filter 0.18s ease, box-shadow 0.18s ease",
                      _hover: isColorBlocks
                        ? {
                            transform: "translateY(-3px) scale(1.04)",
                            filter: "brightness(1.08)",
                            boxShadow: "0 8px 18px rgba(0,0,0,0.18)",
                          }
                        : {
                            filter: "brightness(1.05)",
                            transform: "translateY(-1px)",
                          },
                    })}
                    style={
                      isColorBlocks
                        ? { backgroundColor: navColorMap[item.colorToken] }
                        : undefined
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </div>
    </header>
  );
}
