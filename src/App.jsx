import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Heritage from './components/Heritage';
import Sectors from './components/Sectors';
import MarketExplorer from './components/MarketExplorer';
import Manufacturing from './components/Manufacturing';
import SourcingPlanner from './components/SourcingPlanner';
import Stats from './components/Stats';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Heritage />
        <Sectors />
        <MarketExplorer />
        <Manufacturing />
        <SourcingPlanner />
        <Stats />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
