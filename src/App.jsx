import React from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import TreatmentsOverview from './components/TreatmentsOverview';
import WhyChooseUs from './components/WhyChooseUs';
import AboutClinic from './components/AboutClinic';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import SeasonalOffer from './components/SeasonalOffer';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <TreatmentsOverview />
        <WhyChooseUs />
        <AboutClinic />
        <Gallery />
        <Testimonials />
        <SeasonalOffer />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;