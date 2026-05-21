import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme;
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return systemPrefersDark ? 'dark' : 'light';
  });

  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    // Apply theme attribute to root html element
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // ScrollSpy using IntersectionObserver
  useEffect(() => {
    const sections = ['hero', 'about', 'experience', 'projects', 'education'];
    const elements = sections.map(id => document.getElementById(id)).filter(el => el !== null);

    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -40% 0px', // Trigger when section occupies the vertical center
      threshold: 0,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    elements.forEach(el => observer.observe(el));

    return () => {
      elements.forEach(el => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="app-wrapper">
      <Header theme={theme} toggleTheme={toggleTheme} activeSection={activeSection} />
      
      <main className="main-content">
        <Hero />
        <div className="section-divider"></div>
        <About />
        <div className="section-divider"></div>
        <Experience />
        <div className="section-divider"></div>
        <Projects />
        <div className="section-divider"></div>
        <Education />
      </main>

      <Footer />
    </div>
  );
}
