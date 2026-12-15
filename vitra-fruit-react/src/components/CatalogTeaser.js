import React from 'react';

const pages = [
  { src: '/images/catalog/grapefruit-plate.webp', alt: 'Dried grapefruit wheels on a plate' },
  { src: '/images/catalog/orange-plate.webp', alt: 'Dried orange wheels on a plate' },
  { src: '/images/catalog/cover-shop.webp', alt: 'Catalogue cover: VitraFruits pouches on a shelf' }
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
          <p className="catalog-kicker">Product catalogue · 2026</p>
          <h2 id="catalog-heading" className="catalog-title">Twelve products. Seventeen pages. One book.</h2>
          <p className="catalog-text">
            Turn through the full VitraFruits range, from citrus wheels to vegetable powders, with bulk ordering details for restaurants, bars and retailers.
          </p>
          <div className="catalog-actions">
            <a className="catalog-open" href="catalog.html">Open the catalogue</a>
            <a className="catalog-download" href="/VitraFruits-Profile.pdf" download>Download the PDF (6 MB)</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CatalogTeaser;
