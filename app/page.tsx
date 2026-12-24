import React from "react";
import { MotionProvider } from "@/components/MotionProvider";
import { Chrome } from "@/components/Chrome";
import { HeroSection } from "@/components/sections/HeroSection";
import { PillarsSection } from "@/components/sections/PillarsSection";
import { QuoteSection } from "@/components/sections/QuoteSection";
import { ConceptHorizontalSection } from "@/components/sections/ConceptHorizontalSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { EngineeringSection } from "@/components/sections/EngineeringSection";
import { FactsAndFooterSection } from "@/components/sections/FactsAndFooterSection";

export default function HomePage() {
  return (
    <MotionProvider>
      <Chrome />
      <main className="relative w-full overflow-x-clip">
        <HeroSection />
        <PillarsSection />
        <QuoteSection />
        <ConceptHorizontalSection />
        <ServicesSection />
        <CapabilitiesSection />
        <EngineeringSection />
        <FactsAndFooterSection />
      </main>
    </MotionProvider>
  );
}
