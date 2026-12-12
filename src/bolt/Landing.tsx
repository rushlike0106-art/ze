'use client';
import { lazy, Suspense, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useOffscreenPause, useRevealObserver, useScrollParallax } from '@/bolt/lib/hooks';
import Navbar from '@/bolt/components/Navbar';
import Footer from '@/bolt/components/Footer';
import Hero from '@/bolt/sections/Hero';
import CounterExperience from '@/bolt/sections/CounterExperience';
import EditorialProof from '@/bolt/sections/EditorialProof';

const ProductStage = lazy(() => import('@/bolt/sections/ProductStage'));
const Pricing = lazy(() => import('@/bolt/sections/Pricing'));
const Features = lazy(() => import('@/bolt/sections/Features'));
const HowItWorks = lazy(() => import('@/bolt/sections/HowItWorks'));
const ClosingCta = lazy(() => import('@/bolt/sections/ClosingCta'));

/* Barre de progression optique de défilement (rAF direct sur le DOM, 0 re-render). */
function ScrollProgress() {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      el.style.setProperty('--sp', max > 0 ? (window.scrollY / max).toFixed(4) : '0');
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return <div ref={ref} aria-hidden className="scroll-progress" />;
}

function Hairline() {
  return <div data-reveal aria-hidden className="rc-hairline" />;
}

function SectionFallback() {
  return <div aria-hidden className="min-h-[320px] w-full bg-[#F3F5F9]" />;
}

export default function Landing() {
  const { hash } = useLocation();
  useRevealObserver();
  useScrollParallax();
  useOffscreenPause();

  useEffect(() => {
    if (!hash) return;
    let attempts = 0;
    let timer = 0;
    const tryScroll = () => {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      if (attempts < 12) {
        attempts += 1;
        timer = window.setTimeout(tryScroll, 120);
      }
    };
    timer = window.setTimeout(tryScroll, 80);
    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <div className="rc-public-light relative overflow-x-clip bg-[#F3F5F9] text-base leading-normal text-[#0A0C10]">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-[#0C0D10] focus:px-4 focus:py-2 focus:text-[13px] focus:text-white"
      >
        Aller au contenu
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="contenu">
        <Hero />
        <CounterExperience />
        <EditorialProof />
        <Hairline />
        <Suspense fallback={<SectionFallback />}>
          <ProductStage />
          <Hairline />
          <Pricing />
          <Hairline />
          <Features />
          <Hairline />
          <HowItWorks />
          <ClosingCta />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
