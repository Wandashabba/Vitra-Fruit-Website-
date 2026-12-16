import React from 'react';

const galleryImages = [
  { src: '/images/catalog/mix-plate.webp', alt: 'Dried citrus wheels on a plate' },
  { src: '/images/catalog/cocktail-hero.webp', alt: 'A cocktail rimmed with beetroot powder' },
  { src: '/images/catalog/pineapple-plate.webp', alt: 'Dried pineapple pieces in a bowl' },
  { src: '/images/catalog/beetroot-texture.webp', alt: 'Beetroot powder beside a whole beetroot' },
  { src: '/images/catalog/apple-texture.webp', alt: 'Dried apple slices' }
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
