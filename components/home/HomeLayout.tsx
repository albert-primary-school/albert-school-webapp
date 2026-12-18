import { getShownHeroSlides } from "@/lib/server/cms";

import { Hero } from "./Hero";
import { CoetyFloatingShowcase } from "./CoetyFloatingShowcase";
import { LifeAtAlbert } from "./LifeAtAlbert";
import { Mission } from "./Mission";
import { InformationBoard } from "./InformationBoard";
import { SafetyStrip } from "./SafetyStrip";
import { QuickLinks } from "./QuickLinks";

export async function HomeLayout() {
  const slides = await getShownHeroSlides();

  return (
    <>
      <Hero slides={slides} />
      <CoetyFloatingShowcase scene="campus" />
      <LifeAtAlbert />
      <Mission />
      <InformationBoard />
      <SafetyStrip />
      <QuickLinks />
    </>
  );
}
