import React from 'react';
import { Hero } from '../components/sections/Hero';
import { Problem } from '../components/sections/Problem';
import { WhatIsIshara } from '../components/sections/WhatIsIshara';
import { HowItWorks } from '../components/sections/HowItWorks';
import { LearningExperience } from '../components/sections/LearningExperience';
import { Ecosystem } from '../components/sections/Ecosystem';
import { FinalCTA } from '../components/sections/FinalCTA';

export default function LandingPage() {
  return (
    <main>
      <Hero />
      <Problem />
      <WhatIsIshara />
      <HowItWorks />
      <LearningExperience />
      <Ecosystem />
      <FinalCTA />
    </main>
  );
}
