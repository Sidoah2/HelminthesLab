import React from 'react';
import HeroSection from '../components/sections/HeroSection';
import AboutSection from '../components/sections/AboutSection';
import NematodesKnowledgeSection from '../components/sections/NematodesKnowledgeSection';
import NematodesSection from '../components/sections/NematodesSection';
import SheepSection from '../components/sections/SheepSection';
import DiagnosisSection from '../components/sections/DiagnosisSection';
import UsersSection from '../components/sections/UsersSection';
import FinalCTASection from '../components/sections/FinalCTASection';

const Landing = () => {
  return (
    <div className="bg-scientific-bg">
      <HeroSection />
      <AboutSection />
      <NematodesKnowledgeSection />
      <NematodesSection />
      <SheepSection />
      <DiagnosisSection />
      <UsersSection />
      <FinalCTASection />
    </div>
  );
};

export default Landing;
