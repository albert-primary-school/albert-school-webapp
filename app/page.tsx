import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Hero } from "@/components/home/Hero";
import { LifeAtAlbert } from "@/components/home/LifeAtAlbert";
import { Mission } from "@/components/home/Mission";
import { InformationBoard } from "@/components/home/InformationBoard";
import { SafetyStrip } from "@/components/home/SafetyStrip";
import { Updates } from "@/components/home/Updates";
import { QuickLinks } from "@/components/home/QuickLinks";
import { css } from "@/styled-system/css";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main
        className={css({
          flex: "1",
          display: "flex",
          flexDirection: "column",
        })}
      >
        <Hero />
        <LifeAtAlbert />
        <Mission />
        <InformationBoard />
        <SafetyStrip />
        <Updates />
        <QuickLinks />
      </main>
      <SiteFooter />
    </>
  );
}
