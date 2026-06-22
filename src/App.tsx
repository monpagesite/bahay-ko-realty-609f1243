import React from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { FeaturedListings } from './components/FeaturedListings';
import { WhyBahayKo } from './components/WhyBahayKo';
import { MeetAgents } from './components/MeetAgents';
import { SuccessStories } from './components/SuccessStories';
import { MortgageCalculator } from './components/MortgageCalculator';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <FeaturedListings />
        <WhyBahayKo />
        <MeetAgents />
        <SuccessStories />
        <MortgageCalculator />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
