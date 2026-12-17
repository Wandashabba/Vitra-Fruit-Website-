import React from 'react';

const galleryImages = [
  { src: '/images/catalog/mix-plate-640.webp', srcSet: '/images/catalog/mix-plate-640.webp 640w, /images/catalog/mix-plate.webp 1050w', alt: 'Dried citrus wheels on a plate' },
  { src: '/images/catalog/grapefruit-belt-640.webp', srcSet: '/images/catalog/grapefruit-belt-640.webp 640w, /images/catalog/grapefruit-belt.webp 900w', alt: 'Dried grapefruit slices in their pack' },
  { src: '/images/catalog/cocktail-hero-640.webp', srcSet: '/images/catalog/cocktail-hero-640.webp 640w, /images/catalog/cocktail-hero.webp 934w', alt: 'A cocktail rimmed with beetroot powder' },
  { src: '/images/catalog/beetroot-texture-640.webp', srcSet: '/images/catalog/beetroot-texture-640.webp 640w, /images/catalog/beetroot-texture.webp 712w', alt: 'Beetroot powder beside a whole beetroot' },
  { src: '/images/catalog/beetroot-pair-760.webp', srcSet: '/images/catalog/beetroot-pair-760.webp 760w, /images/catalog/beetroot-pair.webp 1200w', alt: 'Beetroot powder in a pouch and a jar', position: '25% 50%' }
];

function Contact() {

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact-gallery reveal-scale" aria-label="Contact gallery">
          {galleryImages.map((image) => (
            <figure key={image.src} className="contact-gallery-item">
              <img src={image.src} srcSet={image.srcSet} sizes="20vw" alt={image.alt} style={image.position ? { objectPosition: image.position } : undefined} loading="lazy" decoding="async" />
            </figure>
          ))}
          <a href="/contact.html" className="btn btn-contact-page">Contact Us</a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
