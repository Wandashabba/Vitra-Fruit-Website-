import { useEffect, useRef } from 'react';

const REEL_SRC = '/vitrafruits-hero-reel-v3.mp4';
const REEL_POSTER = '/images/hero-reel-poster.jpg';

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
      <section className="film-hero" id="home" aria-label="VitraFruits film">
        <div className="film-hero-frame">
          <video
            ref={videoRef}
            className="film-hero-video"
            src={REEL_SRC}
            poster={REEL_POSTER}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="VitraFruits reel: citrus harvested, washed, sliced, dried and packed, then the full range"
          />
          <div className="film-hero-shade" aria-hidden="true" />
          <div className="film-hero-bar">
            <p className="film-hero-note">
              Cape Town &amp; Pretoria, South Africa
            </p>
            <a href="#shop" className="btn btn-hero film-hero-cta" onClick={handleShopClick}>
              Shop Now
            </a>
          </div>
        </div>
      </section>

      <section className="film-statement" aria-labelledby="film-statement-heading">
        <div className="film-statement-inner reveal">
          <p className="film-statement-kicker">VitraFruits Collection</p>
          <h1 id="film-statement-heading" className="film-statement-title">
            All natural dehydrated fruit from South African harvests. Slices, wheels and powders for cocktails, baking and snacking,{' '}
            <em>so almost nothing goes to waste.</em>
          </h1>
        </div>
      </section>
    </>
  );
}

export default FilmHero;
