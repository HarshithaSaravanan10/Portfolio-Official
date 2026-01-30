import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import MainBackground from './components/background/MainBackground';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Cursor from './components/Cursor';

function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className="relative w-full min-h-screen theme-transition">
      <MainBackground isDark={isDark} />

      <div className="relative z-10 theme-transition">
        <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center p-6 px-12 md:px-24 watercolor-card bg-opacity-80 border-b border-[#d2b48c]/30">
          <div className="flex items-center gap-6">
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-full watercolor-card hover:scale-110 transition-transform flex items-center justify-center w-10 h-10 border border-[#d2b48c]/50"
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? (
                <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464l-.707-.707a1 1 0 00-1.414 1.414l.707.707a1 1 0 001.414-1.414zm2.12 10.607a1 1 0 010-1.414l.706-.707a1 1 0 111.414 1.414l-.707.707a1 1 0 01-1.414 0zM4 11a1 1 0 100-2H3a1 1 0 100 2h1z" /></svg>
              ) : (
                <svg className="w-5 h-5 text-indigo-900" fill="currentColor" viewBox="0 0 20 20"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" /></svg>
              )}
            </button>
          </div>
          <ul className="flex space-x-8">
            {['Home', 'About', 'Skills', 'Experience', 'Projects', 'Contact'].map((item) => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`} className="text-[var(--text-secondary)] hover:text-[var(--accent-blue)] transition-colors font-bold uppercase tracking-widest text-sm theme-transition">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <section id="home" className="min-h-screen flex items-center justify-center pt-20">
          <Hero />
        </section>

        <section id="about" className="min-h-screen py-20 px-10">
          <About />
        </section>

        <section id="skills" className="min-h-screen py-20 px-10">
          <Skills />
        </section>

        <section id="experience" className="min-h-screen py-20 px-10">
          <Experience />
        </section>

        <section id="projects" className="min-h-screen py-20 px-10">
          <Projects />
        </section>


        <section id="contact" className="min-h-screen py-20 px-10 flex items-center justify-center">
          <Contact />
        </section>

        <Cursor />
      </div>
    </div>
  );
}

export default App;
