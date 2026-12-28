import React from "react";
import { PublicHeader } from "@/components/layout/public-header";
import { PublicFooter } from "@/components/layout/public-footer";
import { HeroSection } from "@/components/landing/hero-section";
import { ClassSelectorSection } from "@/components/landing/class-selector";
import { LearningLoopSection } from "@/components/landing/learning-loop";
import { FeatureShowcaseSection } from "@/components/landing/feature-showcase";
import { PlansPreviewSection } from "@/components/landing/plans-preview";
import { ScrollProgressBar } from "@/components/reactbits/scroll-progress";
import { MarqueeStrip } from "@/components/reactbits/background-effects";

const HIGHLIGHTS = [
  "WBBSE Class 10 Madhyamik",
  "WBCHSE Class 11 & 12 Semesters",
  "Science · Commerce · Humanities",
  "My Academic Universe",
  "Semester Navigator",
  "School Test Builder",
  "Question Paper Intelligence",
  "6-Category Mistake Notebook",
  "English & বাংলা Ready",
  "SQLite + Drizzle ORM",
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollProgressBar />
      <PublicHeader />
      <main className="flex-1 overflow-x-clip">
        <HeroSection />
        <MarqueeStrip items={HIGHLIGHTS} />
        <ClassSelectorSection />
        <LearningLoopSection />
        <FeatureShowcaseSection />
        <PlansPreviewSection />
      </main>
      <PublicFooter />
    </div>
  );
}
