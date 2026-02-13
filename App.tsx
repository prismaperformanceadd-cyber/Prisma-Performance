
import React, { useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AuthorityBar } from './components/AuthorityBar';
import { BentoGrid } from './components/BentoGrid';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';

// Use standard GSAP global types as it is loaded via CDN in index.html
declare const gsap: any;
declare const ScrollTrigger: any;

const App: React.FC = () => {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Initial Hero Animations
    const tl = gsap.timeline();
    tl.from(".hero-title", {
      y: 100,
      opacity: 0,
      duration: 1.2,
      ease: "power4.out",
      stagger: 0.2
    })
    .from(".hero-sub", {
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out"
    }, "-=0.6")
    .from(".hero-cta", {
      scale: 0.8,
      opacity: 0,
      duration: 0.8,
      ease: "back.out(1.7)"
    }, "-=0.4");

    // Scroll Revel Animations for Sections
    const revealSections = gsap.utils.toArray('.reveal-section');
    revealSections.forEach((section: any) => {
      gsap.from(section, {
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          toggleActions: "play none none none"
        },
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out"
      });
    });

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach((st: any) => st.kill());
    };
  }, []);

  return (
    <div ref={mainRef} className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <AuthorityBar />
        <BentoGrid />
        <Services />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default App;
