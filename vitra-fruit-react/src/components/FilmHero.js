import { useEffect, useRef } from 'react';

const FILM_SRC = '/vitrafruits-hero-reel-v7.mp4';
const FILM_POSTER = '/images/hero-film-poster.jpg';

function FilmHero() {
  const videoRef = useRef(null);

  const handleShopClick = (event) => {
    event.preventDefault();
    const shopSection = document.querySelector('#shop');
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
    <>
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
            preload="metadata"
            aria-hidden="true"
            tabIndex={-1}
          />
          <div className="film-hero-shade" aria-hidden="true" />
          <div className="film-hero-brand">
            <h1 className="film-hero-word">VitraFruits</h1>
            <p className="film-hero-sub">All natural dehydrated fruit</p>
          </div>
          <div className="film-hero-bar">
            <a href="#shop" className="film-hero-cta" onClick={handleShopClick}>
              <span className="film-hero-cta-oval" aria-hidden="true">shop</span>
              <span className="film-hero-cta-label">The full range</span>
            </a>
          </div>
        </div>
      </section>

      <section className="film-statement" aria-labelledby="film-statement-heading">
        <div className="film-statement-inner reveal">
          <h2 id="film-statement-heading" className="film-statement-title">
            All natural dehydrated fruit from South African harvests. Slices, wheels and powders for cocktails, baking and snacking,{' '}
            <em>so almost nothing goes to waste.</em>
          </h2>
        </div>
      </section>
    </>
  );
}

export default FilmHero;
