"use client"

import { useEffect } from 'react';
import { Toaster } from '@/components/ui/sonner';
import Navigation from '@/sections/Navigation';
import Hero from '@/sections/Hero';
import AboutStrip from '@/sections/AboutStrip';
import Skills from '@/sections/Skills';
import Works from '@/sections/Works';
import Contact from '@/sections/Contact';
import Footer from '@/sections/Footer';

export default function Home() {
  useEffect(() => {
    // Smooth scroll polyfill for older browsers
    document.documentElement.style.scrollBehavior = 'smooth';
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="min-h-screen bg-brand-light dark:bg-zinc-900 text-brand-dark dark:text-zinc-100 transition-colors duration-300">
      <Navigation />
      <main>
        <Hero />
        <AboutStrip />
        <Skills />
        <Works />
        <Contact />
      </main>
      <Footer />
      <Toaster 
        position="bottom-right" 
        toastOptions={{
          style: {
            background: '#2D241E',
            color: '#fff',
            border: 'none',
          },
        }}
      />
    </div>
  );
}
