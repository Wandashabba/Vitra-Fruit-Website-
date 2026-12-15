import React from 'react';

const pages = [
  { src: '/images/catalog/grapefruit-plate.webp', alt: 'Dried grapefruit wheels on a plate' },
  { src: '/images/catalog/cover-shop.webp', alt: 'Catalogue cover: VitraFruits pouches on a shelf' },
  { src: '/images/catalog/lemon-plate.webp', alt: 'Dried lemon wheels on a plate' }
];

function CatalogTeaser() {
  return (
    <section className="catalog-teaser" id="catalogue" aria-labelledby="catalog-heading">
      <div className="catalog-teaser-inner">
        <a className="catalog-fan reveal-left" href="catalog.html" aria-label="Open the product catalogue">
          {pages.map((page, index) => (
            <span key={page.src} className={`catalog-page catalog-page-${index + 1}`}>
              <img src={page.src} alt={page.alt} loading="lazy" decoding="async" />
            </span>
          ))}
        </a>
        <div className="catalog-copy reveal-right">
          <p className="catalog-kicker">Catalogue</p>
          <h2 id="catalog-heading" className="catalog-title">The VitraFruits product catalogue</h2>
          <p className="catalog-text">
            Browse the full range of citrus wheels, dried fruit and vegetable powders, with details for bulk orders.
          </p>
          <div className="catalog-actions">
            <a className="btn catalog-open" href="catalog.html">Open the catalogue</a>
            <a className="catalog-download" href="/VitraFruits-Profile.pdf" download>Download the PDF</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CatalogTeaser;
