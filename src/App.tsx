import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Achievements } from './components/Achievements';
import { Services } from './components/Services';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-mono-black text-mono-white font-sans selection:bg-mono-white selection:text-mono-black relative">
      {/* Sleek Navigation Bar */}
      <Navbar />

      <main>
        {/* Section 1: Home / Hero */}
        <Hero />

        {/* Section 2: About Me & Education */}
        <About />

        {/* Section 3: Technical Skills */}
        <Skills />

        {/* Section 4: Experience */}
        <Experience />

        {/* Section 5: Featured Projects */}
        <Projects />

        {/* Section 6: Achievements and Activities */}
        <Achievements />

        {/* Section 7: Services & Areas of Technical Contribution */}
        <Services />

        {/* Section 8: Contact */}
        <Contact />
      </main>

      {/* Section 9: Minimal Elegant Footer */}
      <Footer />
    </div>
  );
};

export default App;

