"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { css } from "@/styled-system/css";
import { school, strapline } from "@/lib/content/home";
import { placeholderAvatars } from "@/lib/content/placeholders";
import { useThemeVariant } from "@/components/layout/ThemeProvider";
import { Container } from "@/components/layout/Container";
import { Hero } from "./Hero";
import { LifeAtAlbert } from "./LifeAtAlbert";
import { Mission } from "./Mission";
import { InformationBoard } from "./InformationBoard";
import { SafetyStrip } from "./SafetyStrip";
import { Updates } from "./Updates";
import { QuickLinks } from "./QuickLinks";
import { CoetyFloatingShowcase } from "./CoetyFloatingShowcase";
import { MottoFlow } from "./MottoFlow";

/** Theme 2: Big sticky landing picture that content scrolls up over from bottom to top */
function CoverRevealLayout() {
  return (
    <div>
      <section
        aria-label="Welcome to Albert Primary"
        className={css({
          position: "sticky",
          top: 0,
          zIndex: 0,
          minH: { base: "76svh", md: "86svh" },
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        })}
        style={{
          backgroundImage: "url('/placeholders/scene-playground.svg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div
          aria-hidden
          className={css({
            position: "absolute",
            inset: 0,
            bg: "linear-gradient(180deg, rgba(15,42,24,0.22) 0%, rgba(15,42,24,0.52) 100%)",
          })}
        />
        <Container
          className={css({
            position: "relative",
            zIndex: 1,
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "4",
            py: "12",
          })}
        >
          <div
            className={css({
              width: { base: "112px", md: "136px" },
              height: { base: "112px", md: "136px" },
              aspectRatio: "1 / 1",
              borderRadius: "full",
              bg: "white",
              p: "3",
              boxShadow: "0 16px 40px rgba(0,0,0,0.28)",
              display: "grid",
              placeItems: "center",
              overflow: "hidden",
              flexShrink: 0,
            })}
          >
            <Image
              src="/albert-logo.png"
              alt="Albert Primary School crest"
              width={116}
              height={116}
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
              fontSize: { base: "2.2rem", md: "3.5rem" },
              color: "white",
              textShadow: "0 4px 20px rgba(0,0,0,0.4)",
            })}
          >
            {school.name}
          </h1>
          <MottoFlow compact />
          <p
            className={css({
              mt: "2",
              px: "4",
              py: "2",
              borderRadius: "full",
              bg: "rgba(255,255,255,0.92)",
              color: "brand",
              fontWeight: "700",
              fontSize: "0.9rem",
              boxShadow: "0 8px 20px rgba(0,0,0,0.18)",
            })}
          >
            Scroll down to explore ↓
          </p>
        </Container>
      </section>

      {/* Rising content sheet that slides over and hides the landing image */}
      <div
        className={css({
          position: "relative",
          zIndex: 2,
          bg: "surface",
          borderTopRadius: { base: "1.75rem", md: "2.75rem" },
          boxShadow: "0 -20px 50px rgba(15, 23, 42, 0.28)",
          overflow: "hidden",
        })}
      >
        <div
          className={[
            "albert-life-backdrop",
            css({
              pt: "4",
            }),
          ].join(" ")}
        >
          <div
            aria-hidden
            className={css({
              width: "64px",
              height: "6px",
              borderRadius: "full",
              bg: "brand",
              opacity: 0.35,
              mx: "auto",
            })}
          />
          <LifeAtAlbert framelessTop />
        </div>
        <Mission />
        <Updates />
        <InformationBoard />
        <SafetyStrip />
        <QuickLinks />
      </div>
    </div>
  );
}

/** Theme 3: Scroll Curtain Pull — twin curtains part as user scrolls, bringing content up */
function CurtainPullLayout() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onScroll = () => {
      const p = mq.matches ? 1 : Math.min(1, Math.max(0, window.scrollY / 380));
      setProgress(p);
    };
    const raf = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const shift = progress * 56;
  const contentLift = (1 - progress) * 48;

  return (
    <div>
      <section
        aria-label="Curtain reveal welcome"
        className={css({
          position: "relative",
          minH: { base: "68svh", md: "76svh" },
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        })}
        style={{
          backgroundImage: "url('/placeholders/scene-classroom.svg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Left curtain panel */}
        <div
          aria-hidden
          className="albert-gradient-run"
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: 0,
            width: "52%",
            transform: `translateX(-${shift}%)`,
            transition: "transform 0.1s linear",
            zIndex: 2,
            boxShadow: "12px 0 36px rgba(0,0,0,0.22)",
          }}
        />
        {/* Right curtain panel */}
        <div
          aria-hidden
          className="albert-gradient-run"
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            right: 0,
            width: "52%",
            transform: `translateX(${shift}%)`,
            transition: "transform 0.1s linear",
            zIndex: 2,
            boxShadow: "-12px 0 36px rgba(0,0,0,0.22)",
          }}
        />

        {/* Centre revealed welcome */}
        <Container
          className={css({
            position: "relative",
            zIndex: 3,
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "4",
            py: "10",
          })}
        >
          <div
            className={css({
              width: "120px",
              height: "120px",
              aspectRatio: "1 / 1",
              borderRadius: "full",
              bg: "white",
              p: "3",
              boxShadow: "0 14px 36px rgba(0,0,0,0.24)",
              display: "grid",
              placeItems: "center",
              overflow: "hidden",
              flexShrink: 0,
            })}
          >
            <Image
              src="/albert-logo.png"
              alt="Albert Primary School crest"
              width={104}
              height={104}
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
              fontSize: { base: "2rem", md: "3.2rem" },
              color: "white",
              textShadow: "0 3px 18px rgba(0,0,0,0.45)",
            })}
          >
            {school.shortName}
          </h1>
          <MottoFlow compact />
          <p
            className={css({
              px: "4",
              py: "1.5",
              borderRadius: "full",
              bg: "rgba(255,255,255,0.92)",
              color: "brand",
              fontWeight: "700",
              fontSize: "0.85rem",
            })}
          >
            Scroll to pull back the curtain ↓
          </p>
        </Container>
      </section>

      <div
        style={{
          transform: `translateY(${contentLift}px)`,
          transition: "transform 0.12s linear",
        }}
      >
        <LifeAtAlbert />
        <Mission />
        <Updates />
        <InformationBoard />
        <SafetyStrip />
        <QuickLinks />
      </div>
    </div>
  );
}

/** Theme 5: Split-screen sticky left story panel + right scrolling cards */
function SplitStickyLayout() {
  return (
    <div
      className={css({
        display: "grid",
        gridTemplateColumns: { base: "1fr", lg: "380px 1fr" },
        alignItems: "start",
      })}
    >
      <aside
        className={[
          "albert-gradient-run",
          css({
            position: { base: "relative", lg: "sticky" },
            top: { lg: "5rem" },
            minH: { lg: "calc(100vh - 5rem)" },
            p: { base: "6", md: "8" },
            color: "white",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            gap: "5",
          }),
        ].join(" ")}
      >
        <div
          className={css({
            width: "112px",
            height: "112px",
            aspectRatio: "1 / 1",
            borderRadius: "full",
            bg: "white",
            p: "3",
            boxShadow: "0 12px 30px rgba(0,0,0,0.22)",
            display: "grid",
            placeItems: "center",
            overflow: "hidden",
            flexShrink: 0,
          })}
        >
          <Image
            src="/albert-logo.png"
            alt="Albert Primary School crest"
            width={96}
            height={96}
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
            fontSize: "2rem",
            textShadow: "0 2px 12px rgba(0,0,0,0.25)",
          })}
        >
          {school.shortName}
        </h1>
        <p className={css({ m: 0, fontWeight: "600", opacity: 0.95 })}>
          {strapline.en}
        </p>
        <div className={css({ display: "flex", gap: "4", mt: "2" })}>
          {placeholderAvatars.slice(0, 2).map((av) => (
            <div
              key={av.id}
              className={[
                "albert-glow-ring",
                css({
                  width: "84px",
                  height: "84px",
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
                  alt={av.alt}
                  fill
                  sizes="84px"
                  className={css({
                    objectFit: "cover",
                    objectPosition: "top center",
                  })}
                />
              </div>
            </div>
          ))}
        </div>
      </aside>

      <div>
        <LifeAtAlbert compact />
        <Mission />
        <Updates />
        <InformationBoard />
        <SafetyStrip />
        <QuickLinks />
      </div>
    </div>
  );
}

/** Theme 6: Bento / Magazine Mosaic Grid */
function BentoMosaicLayout() {
  return (
    <div>
      <Hero />
      <Container className={css({ py: { base: "8", md: "12" } })}>
        <div
          className={css({
            display: "grid",
            gap: "6",
            gridTemplateColumns: { base: "1fr", lg: "repeat(12, 1fr)" },
          })}
        >
          <div
            className={css({
              gridColumn: { base: "span 1", lg: "span 7" },
              borderRadius: "lg",
              borderWidth: "3px",
              borderStyle: "solid",
              borderColor: "border",
              bg: "surface",
              boxShadow: "card",
              overflow: "hidden",
            })}
          >
            <Mission />
          </div>
          <div
            className={css({
              gridColumn: { base: "span 1", lg: "span 5" },
              borderRadius: "lg",
              borderWidth: "3px",
              borderStyle: "solid",
              borderColor: "border",
              boxShadow: "card",
              overflow: "hidden",
            })}
          >
            <LifeAtAlbert compact />
          </div>
          <div
            className={css({
              gridColumn: { base: "span 1", lg: "span 6" },
              borderRadius: "lg",
              borderWidth: "3px",
              borderStyle: "solid",
              borderColor: "border",
              boxShadow: "card",
              overflow: "hidden",
            })}
          >
            <InformationBoard />
          </div>
          <div
            className={css({
              gridColumn: { base: "span 1", lg: "span 6" },
              borderRadius: "lg",
              borderWidth: "3px",
              borderStyle: "solid",
              borderColor: "border",
              bg: "surface",
              boxShadow: "card",
              overflow: "hidden",
            })}
          >
            <SafetyStrip />
          </div>
        </div>
      </Container>
      <Updates />
      <QuickLinks />
    </div>
  );
}

/** Theme 7: Layered Stacking Card Deck */
function StickyDeckLayout() {
  const deckCard = (topOffset: string, borderColor: string) =>
    css({
      position: "sticky",
      top: topOffset,
      borderTopRadius: "2rem",
      borderTopWidth: "6px",
      borderTopStyle: "solid",
      boxShadow: "0 -14px 36px rgba(15, 23, 42, 0.16)",
      bg: "surface",
      overflow: "hidden",
      mt: "-1rem",
    }) +
    " " +
    borderColor;

  return (
    <div>
      <Hero />
      <div className={css({ position: "relative" })}>
        <div
          className={deckCard("4.5rem", "")}
          style={{ borderTopColor: "var(--color-nav-1)" }}
        >
          <LifeAtAlbert framelessTop />
        </div>
        <div
          className={deckCard("5.5rem", "")}
          style={{ borderTopColor: "var(--color-nav-3)" }}
        >
          <Mission />
        </div>
        <div
          className={deckCard("6.5rem", "")}
          style={{ borderTopColor: "var(--color-nav-4)" }}
        >
          <Updates />
        </div>
        <div
          className={deckCard("7.5rem", "")}
          style={{ borderTopColor: "var(--color-nav-5)" }}
        >
          <InformationBoard />
        </div>
        <div
          className={deckCard("8.5rem", "")}
          style={{ borderTopColor: "var(--color-nav-6)" }}
        >
          <SafetyStrip />
          <QuickLinks />
        </div>
      </div>
    </div>
  );
}

/** Theme 8: Asymmetric 60/40 Editorial Colour Blocks */
function AsymmetricSplitLayout() {
  return (
    <div>
      <Hero />
      <div
        className={css({
          display: "grid",
          gridTemplateColumns: { base: "1fr", lg: "3fr 2fr" },
        })}
      >
        <div className={css({ bg: "surface" })}>
          <Mission />
        </div>
        <div>
          <LifeAtAlbert compact />
        </div>
      </div>
      <div
        className={css({
          display: "grid",
          gridTemplateColumns: { base: "1fr", lg: "2fr 3fr" },
        })}
      >
        <div className={css({ bg: "surface" })}>
          <SafetyStrip />
        </div>
        <div>
          <InformationBoard />
        </div>
      </div>
      <Updates />
      <QuickLinks />
    </div>
  );
}

/** Theme 9: Overlapping 3-Card Hero Dock + Polaroid-Tilted Gallery */
function OverlappingDockLayout() {
  return (
    <div>
      <Hero />
      <div
        className={css({
          position: "relative",
          zIndex: 3,
          mt: { base: "-2rem", md: "-4.5rem" },
        })}
      >
        <Updates />
      </div>
      <LifeAtAlbert tilted />
      <Mission />
      <InformationBoard />
      <SafetyStrip />
      <QuickLinks />
    </div>
  );
}

/** Theme 10: Bilingual EN/CY Dual-Track Staggered Layout */
function BilingualTracksLayout() {
  return (
    <div>
      <Hero />
      <Container className={css({ py: { base: "8", md: "12" } })}>
        <div
          className={css({
            position: "relative",
            display: "grid",
            gap: "6",
            gridTemplateColumns: { base: "1fr", lg: "1fr 1fr" },
          })}
        >
          <div
            className={css({
              borderRadius: "lg",
              borderLeftWidth: "8px",
              borderLeftStyle: "solid",
              borderLeftColor: "brand",
              bg: "surface",
              boxShadow: "card",
              overflow: "hidden",
            })}
          >
            <Mission />
          </div>
          <div
            className={css({
              mt: { lg: "8" },
              borderRadius: "lg",
              borderRightWidth: "8px",
              borderRightStyle: "solid",
              borderRightColor: "secondary",
              boxShadow: "card",
              overflow: "hidden",
            })}
          >
            <LifeAtAlbert compact />
          </div>
        </div>
      </Container>
      <Updates />
      <InformationBoard />
      <SafetyStrip />
      <QuickLinks />
    </div>
  );
}

export function HomeLayout() {
  const { variant } = useThemeVariant();

  switch (variant.layoutMode) {
    case "coetyShowcase":
      return (
        <>
          <Hero />
          <CoetyFloatingShowcase scene="campus" />
          <LifeAtAlbert />
          <Mission />
          <InformationBoard />
          <SafetyStrip />
          <QuickLinks />
        </>
      );
    case "coverReveal":
      return <CoverRevealLayout />;
    case "curtainPull":
      return <CurtainPullLayout />;
    case "fixedParallax":
      return (
        <>
          <Hero />
          <CoetyFloatingShowcase showHighlightBars scene="campus" />
          <LifeAtAlbert />
          <Mission />
          <InformationBoard />
          <SafetyStrip />
          <QuickLinks />
        </>
      );
    case "splitSticky":
      return <SplitStickyLayout />;
    case "bentoMosaic":
      return <BentoMosaicLayout />;
    case "stickyDeck":
      return <StickyDeckLayout />;
    case "asymmetricSplit":
      return <AsymmetricSplitLayout />;
    case "overlappingDock":
      return <OverlappingDockLayout />;
    case "bilingualTracks":
      return <BilingualTracksLayout />;
    default:
      return (
        <>
          <Hero />
          <LifeAtAlbert />
          <Mission />
          <InformationBoard />
          <SafetyStrip />
          <Updates />
          <QuickLinks />
        </>
      );
  }
}
