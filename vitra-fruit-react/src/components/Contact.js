import React from 'react';

const galleryImages = [
  { src: '/images/catalog/grapefruit-belt.webp', alt: 'Dried grapefruit slices in their pack' },
  { src: '/images/catalog/mix-plate.webp', alt: 'Dried citrus wheels on a plate' },
  { src: '/images/catalog/cocktail-hero.webp', alt: 'A cocktail rimmed with beetroot powder' },
  { src: '/images/catalog/beetroot-texture.webp', alt: 'Beetroot powder beside a whole beetroot' },
  { src: '/images/catalog/beetroot-set.webp', alt: 'Beetroot powder loose, in a pouch and in a jar' }
];

function Contact() {

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="contact-gallery reveal-scale" aria-label="Contact gallery">
          {galleryImages.map((image) => (
            <figure key={image.src} className="contact-gallery-item">
              <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
            </figure>
          ))}
          <a href="/contact.html" className="btn btn-contact-page">Contact Us</a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
