import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIBackground from './components/AIBackground';
import ProgrammerAvatar from './components/ProgrammerAvatar';

function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen text-white relative overflow-hidden">
      <AIBackground />
      <ProgrammerAvatar />
      <div className="relative z-10">
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
                        <main>
                  <Hero />
                  <About />
                  <Experience />
                  <Projects />
                  <Skills />
                  <Contact />
                </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
