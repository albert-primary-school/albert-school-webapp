import { Hero } from "./Hero";
import { CoetyFloatingShowcase } from "./CoetyFloatingShowcase";
import { LifeAtAlbert } from "./LifeAtAlbert";
import { Mission } from "./Mission";
import { InformationBoard } from "./InformationBoard";
import { SafetyStrip } from "./SafetyStrip";
import { QuickLinks } from "./QuickLinks";

export function HomeLayout() {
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
}
