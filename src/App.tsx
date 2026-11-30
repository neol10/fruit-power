import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Header } from './components/Header';
import { CinematicHero } from './components/CinematicHero';
import { HighlightsBand } from './components/HighlightsBand';
import { ProductsSection } from './components/ProductsSection';
import { FactorySection } from './components/FactorySection';
import { ChannelsSection } from './components/ChannelsSection';
import { SpaceSection } from './components/SpaceSection';
import { DeliveryCtaSection } from './components/DeliveryCtaSection';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const mainRef = useRef<HTMLDivElement | null>(null);
  const [headerSolid, setHeaderSolid] = useState(false);

  const handlePastHeroChange = useCallback((isPast: boolean) => {
    setHeaderSolid(isPast);
  }, []);

  // Revelações editoriais discretas nas seções abaixo do hero (sem atrasar leitura)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const revealEls = gsap.utils.toArray<HTMLElement>('[data-reveal]');
      revealEls.forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 22,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainRef} className="min-h-screen bg-[#190B29]">
      <Header isSolid={headerSolid} />
      <main>
        <CinematicHero onPastHeroChange={handlePastHeroChange} />
        <HighlightsBand />
        <ProductsSection />
        <FactorySection />
        <ChannelsSection />
        <SpaceSection />
        <DeliveryCtaSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
