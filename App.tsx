
import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Skills from './components/Skills';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AOS from 'aos';

const App: React.FC = () => {
  useEffect(() => {
    // Initialize AOS after content is mounted
    AOS.init({
      duration: 800,
      once: false, // Changed to false for a more dynamic "perpetual" premium feel
      easing: 'ease-out-quint',
      offset: 100,
    });
  }, []);

  return (
    <div className="min-h-screen font-sans selection:bg-brand-accent/30 selection:text-white relative bg-brand-black">
      <Header />
      <main>
        <section id="home">
          <Hero />
        </section>
        
        <section id="about" className=" relative overflow-hidden">
          <About />
        </section>
        
        <section id="services" className="bg-brand-dark/30 border-y border-white/5">
          <Services />
        </section>
        
        <section id="expertise" className="py-28">
          <Skills />
        </section>
        
        <section id="testimonials" className=" bg-brand-dark/30 border-y border-white/5">
          <Testimonials />
        </section>
        
        <section id="contact" className="">
          <Contact />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
