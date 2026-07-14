import { generateMetadataFor } from '@/config/routes';
import { Hairline } from '@/components/layout/rule';
import { IndexSpine } from '@/components/layout/index-spine';
import { Hero } from './_home/hero';
import { WhyThisProgram, WhoCanApply } from './_home/sections';
import { WhatWeBuild, BuilderJourney } from './_home/build-journey';
import { FeaturedShowcase } from './_home/showcase';
import { ApplicationPreview } from './_home/application-preview';
import { Faq } from './_home/faq';

export function generateMetadata() {
  return generateMetadataFor.home();
}

// `/` — THE MANIFEST homepage shell (Design Constitution, CLAUDE.md). Nine sections in order; this
// pass lays the structure — real eyebrows, real H2s, one-line intros, correct type + 96/160 rhythm.
// The index spine tracks the six content sections (#program…#apply). Body content lands in later
// prompts. Copy is declarative, from the Constitution's source of truth — no lorem, no hype.
export default function Home() {
  return (
    <main id="main">
      <IndexSpine />

      {/* 01 — Hero (app/_home/hero.tsx): asymmetric editorial, orchestrated entrance, visualization. */}
      <Hero />

      <Hairline />

      {/* 02 — Why This Program (app/_home/sections.tsx) */}
      <WhyThisProgram />

      <Hairline />

      {/* 03 — Who Can Apply (app/_home/sections.tsx) */}
      <WhoCanApply />

      <Hairline />

      {/* 04 — What We Build (app/_home/build-journey.tsx) */}
      <WhatWeBuild />

      <Hairline />

      {/* 05 — Builder Journey (app/_home/build-journey.tsx) */}
      <BuilderJourney />

      <Hairline />

      {/* 06 — Featured Showcase (app/_home/showcase.tsx): the one inverted (--ink) section. */}
      <FeaturedShowcase />

      <Hairline />

      {/* 07 — Application Preview (app/_home/application-preview.tsx) */}
      <ApplicationPreview />

      <Hairline />

      {/* 08 — FAQ (app/_home/faq.tsx) */}
      <Faq />

      {/* 09 — Footer is global (rendered by the root layout). */}
    </main>
  );
}
