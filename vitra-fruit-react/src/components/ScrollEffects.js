import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Wrap each word of a heading in a clipped span so it can rise into view.
function splitWords(element) {
  if (!element || element.dataset.split === 'true') return [];
  const text = element.textContent.trim();
  element.textContent = '';
  const words = text.split(/\s+/);
  words.forEach((word, index) => {
    const mask = document.createElement('span');
    mask.className = 'word-mask';
    const inner = document.createElement('span');
    inner.className = 'word';
    inner.textContent = word;
    mask.appendChild(inner);
    element.appendChild(mask);
    if (index < words.length - 1) element.appendChild(document.createTextNode(' '));
  });
  element.dataset.split = 'true';
  return Array.from(element.querySelectorAll('.word'));
}

function ScrollEffects() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;

    // Smooth scrolling, tuned like Joe Public's: a short ease-out with a little inertia.
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4
    });
    window.lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // 1. Section headings rise in word by word.
      document.querySelectorAll('.crowd-title, .catalog-title').forEach((heading) => {
        const words = splitWords(heading);
        if (!words.length) return;
        gsap.fromTo(
          words,
          { yPercent: 60, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            stagger: 0.05,
            scrollTrigger: { trigger: heading, start: 'top 88%', once: true }
          }
        );
      });

      // 2. Crowd Pleasers cards come up one after another.
      const cards = gsap.utils.toArray('.crowd-item');
      if (cards.length) {
        gsap.fromTo(
          cards,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            stagger: 0.06,
            scrollTrigger: { trigger: '.crowd-grid', start: 'top 85%', once: true }
          }
        );
      }

      // 3. The shipping photo moves slower than the page.
      if (document.querySelector('.ship-band-image')) {
        gsap.fromTo(
          '.ship-band-image',
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: { trigger: '.ship-band', start: 'top bottom', end: 'bottom top', scrub: true }
          }
        );
        gsap.fromTo(
          '.ship-band-copy',
          { y: 16 },
          {
            y: -16,
            ease: 'none',
            scrollTrigger: { trigger: '.ship-band', start: 'top bottom', end: 'bottom top', scrub: true }
          }
        );
      }

      // 4. The catalogue cover lifts as the section arrives.
      if (document.querySelector('.catalog-book')) {
        gsap.fromTo(
          '.catalog-book',
          { '--open': 0 },
          {
            '--open': 0.22,
            ease: 'none',
            scrollTrigger: { trigger: '.catalog-teaser', start: 'top 80%', end: 'center 50%', scrub: true }
          }
        );
        gsap.fromTo(
          '.book',
          { x: -40, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: 'power2.out',
            scrollTrigger: { trigger: '.catalog-teaser', start: 'top 80%', once: true }
          }
        );
      }
      // 5. Contact gallery tiles drift at different speeds.
      const tiles = gsap.utils.toArray('.contact-gallery-item img');
      tiles.forEach((tile, index) => {
        const drift = [-8, 6, -10, 7, -6][index % 5];
        gsap.fromTo(
          tile,
          { y: -drift },
          {
            y: drift,
            ease: 'none',
            scrollTrigger: { trigger: '.contact', start: 'top bottom', end: 'bottom top', scrub: true }
          }
        );
      });
    });

    // Lenis moves the window, so keep ScrollTrigger's measurements fresh once images settle.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    const refreshTimer = setTimeout(refresh, 800);

    return () => {
      clearTimeout(refreshTimer);
      window.removeEventListener('load', refresh);
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
      if (window.lenis === lenis) window.lenis = undefined;
    };
  }, []);

  return null;
}

export default ScrollEffects;
