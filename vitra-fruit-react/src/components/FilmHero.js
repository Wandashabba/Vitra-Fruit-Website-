import { useEffect, useRef } from 'react';

/* Posters match the two preloads in public/index.html. The film is cropped to the
   centre (object-fit: cover), so tall screens get a centre-cropped portrait poster. */
const PORTRAIT_QUERY = '(max-aspect-ratio: 3/4)';
const POSTER_PORTRAIT = '/images/hero-poster-portrait.webp';
const POSTER_WIDE = '/images/hero-poster-wide.webp';
const IS_PORTRAIT =
  typeof window !== 'undefined' && window.matchMedia && window.matchMedia(PORTRAIT_QUERY).matches;
const FILM_POSTER = IS_PORTRAIT ? POSTER_PORTRAIT : POSTER_WIDE;
/* Tall screens only ever see the middle of the wide film, so they get that middle
   cut out (960x1280, same frames and frame rate): 4.3 MB instead of 14.1 MB. */
const FILM_SRC = IS_PORTRAIT ? '/vitrafruits-hero-portrait.mp4' : '/vitrafruits-hero-colour.mp4';

function FilmHero() {
  const videoRef = useRef(null);

  const handleShopClick = (event) => {
    event.preventDefault();
    const shopSection = document.querySelector('#shop');
    if (shopSection && window.lenis) {
      window.lenis.scrollTo(shopSection, { offset: -72 });
      return;
    }
    if (shopSection) {
      shopSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    window.location.hash = '#shop';
  };

  /* Honour reduced motion: leave the poster in place instead of looping film. */
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      if (media.matches) {
        video.pause();
        video.removeAttribute('autoplay');
      } else {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
      }
    };
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, []);

  return (
    <section className="film-hero" id="home" aria-label="VitraFruits">
      <div className="film-hero-frame">
          <video
            ref={videoRef}
            className="film-hero-video"
            src={FILM_SRC}
            poster={FILM_POSTER}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            tabIndex={-1}
          />
          <div className="film-hero-shade" aria-hidden="true" />
          <div className="film-hero-brand">
            <h1 className="film-hero-word film-hero-word--hidden">VitraFruits</h1>
            <p className="film-hero-sub">All natural dehydrated fruit</p>
            <a href="#shop" className="film-hero-cta" onClick={handleShopClick}>
              <span className="film-hero-cta-oval">Shop now</span>
            </a>
          </div>
        </div>
    </section>
  );
}

export default FilmHero;
