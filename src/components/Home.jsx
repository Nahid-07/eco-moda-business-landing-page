import React from 'react';
import Hero from './Hero';
import MarketProblem from './MarketProblem';
import ImpactStats from './ImpactStats';
import OurStory from './OurStory';
import Products from './Products';
import FactoryGallery from './FactoryGallery';

const Home = () => {
  return (
    <main>
      <Hero />
      <MarketProblem />
      <ImpactStats />
      <OurStory />
      <Products />
      <FactoryGallery />
    </main>
  );
};

export default Home;