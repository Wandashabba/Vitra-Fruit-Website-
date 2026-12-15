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
      duration: 1.2,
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
      // 1. The film hero stays pinned behind the page; as the next section slides over it the
      //    footage pushes in, dims, and the wordmark drifts up.
      const hero = document.querySelector('.film-hero');
      if (hero) {
        gsap.to('.film-hero-frame video', {
          scale: 1.12,
          ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true }
        });
        gsap.to('.film-hero-dim', {
          opacity: 0.72,
          ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true }
        });
        gsap.to('.film-hero-brand', {
          y: -90,
          opacity: 0,
          ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: '60% top', scrub: true }
        });
        gsap.to('.film-hero-bar', {
          y: -40,
          opacity: 0,
          ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: '45% top', scrub: true }
        });
      }

      // 2. Section headings rise in word by word.
      document.querySelectorAll('.crowd-title, .catalog-title').forEach((heading) => {
        const words = splitWords(heading);
        if (!words.length) return;
        gsap.fromTo(
          words,
          { yPercent: 110 },
          {
            yPercent: 0,
            duration: 0.9,
            ease: 'power3.out',
            stagger: 0.07,
            scrollTrigger: { trigger: heading, start: 'top 88%', once: true }
          }
        );
      });

      // 3. Crowd Pleasers cards come up one after another.
      const cards = gsap.utils.toArray('.crowd-item');
      if (cards.length) {
        gsap.fromTo(
          cards,
          { y: 56, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            stagger: 0.1,
            scrollTrigger: { trigger: '.crowd-grid', start: 'top 85%', once: true }
          }
        );
      }

      // 4. The shipping photo moves slower than the page.
      if (document.querySelector('.ship-band-image')) {
        gsap.fromTo(
          '.ship-band-image',
          { yPercent: -10 },
          {
            yPercent: 10,
            ease: 'none',
            scrollTrigger: { trigger: '.ship-band', start: 'top bottom', end: 'bottom top', scrub: true }
          }
        );
        gsap.fromTo(
          '.ship-band-copy',
          { y: 40 },
          {
            y: -40,
            ease: 'none',
            scrollTrigger: { trigger: '.ship-band', start: 'top bottom', end: 'bottom top', scrub: true }
          }
        );
      }

      // 5. The catalogue pages fan open as the section arrives.
      if (document.querySelector('.catalog-fan')) {
        gsap.fromTo(
          '.catalog-fan',
          { '--fan': 0 },
          {
            '--fan': 1,
            ease: 'none',
            scrollTrigger: { trigger: '.catalog-teaser', start: 'top 85%', end: 'center 55%', scrub: true }
          }
        );
      }

      // 6. Contact gallery tiles drift at different speeds.
      const tiles = gsap.utils.toArray('.contact-gallery-item img');
      tiles.forEach((tile, index) => {
        const drift = [-18, 14, -22, 16, -12][index % 5];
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
