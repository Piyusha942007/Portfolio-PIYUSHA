import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from './components/Hero';
import JourneyTrack from './components/JourneyTrack';
import SkillsOrbit from './components/SkillsOrbit';
import Projects from './components/Projects';
import Contact from './components/Contact';

gsap.registerPlugin(ScrollTrigger);

function App() {
  // Synchronize Lenis smooth scroll and GSAP ScrollTrigger ticker frames
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Apple-like easeOutExpo
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    // Connect Lenis scroll event to ScrollTrigger updates
    lenis.on('scroll', ScrollTrigger.update);

    (window as any).lenis = lenis;

    // Drive Lenis updates using GSAP's frame-rate ticker (GPU synced)
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    // Disable lag smoothing to prevent animation jumps
    gsap.ticker.lagSmoothing(0);

    // Clean up scroll engine on unmount
    return () => {
      lenis.destroy();
      (window as any).lenis = null;
      gsap.ticker.remove((time) => lenis.raf(time * 1000));
    };
  }, []);

  return (
    <div className="w-full min-h-screen bg-luxury-ivory text-luxury-charcoal">
      {/* 1. Prisma-Style Cinematic Hero section */}
      <Hero />
      
      {/* 2. Cinematic Horizontal Storytelling Journey Track */}
      <JourneyTrack />
      
      {/* 3. Centered Orbiting Skills Constellation */}
      <SkillsOrbit />

      {/* 4. Premium Expanding Projects Showcase */}
      <Projects />

      {/* 5. Final Connection Section */}
      <Contact />
    </div>
  );
}

export default App;
