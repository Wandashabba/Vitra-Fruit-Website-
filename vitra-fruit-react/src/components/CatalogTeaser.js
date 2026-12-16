import React from 'react';

function CatalogTeaser() {
  return (
    <section className="catalog-teaser" id="catalogue" aria-labelledby="catalog-heading">
      <div className="catalog-teaser-inner">
        <a className="catalog-book" href="catalog.html" aria-label="Open the product catalogue">
          <span className="book">
            <span className="book-pages">
              <img src="/images/catalog/orange-plate.webp" alt="" loading="lazy" decoding="async" />
              <img src="/images/catalog/grapefruit-jar.webp" alt="" loading="lazy" decoding="async" />
              <img src="/images/catalog/lime-jar.webp" alt="" loading="lazy" decoding="async" />
              <img src="/images/catalog/beetroot-jar.webp" alt="" loading="lazy" decoding="async" />
            </span>
            <span className="book-cover">
              <span className="book-cover-front">
                <img src="/images/catalog/cover-shop.webp" alt="Catalogue cover: VitraFruits pouches on the shop counter" loading="lazy" decoding="async" />
                <span className="book-cover-label">
                  <span className="book-cover-brand">Vitra<small>Fruits</small></span>
                  <span className="book-cover-sub">Product catalogue</span>
                </span>
              </span>
              <span className="book-cover-back" aria-hidden="true">
                <img src="/images/catalog/lemon-plate.webp" alt="" loading="lazy" decoding="async" />
              </span>
            </span>
          </span>
          <span className="book-hint">Open the catalogue</span>
        </a>

        <div className="catalog-copy">
          <p className="catalog-kicker reveal">Catalogue</p>
          <h2 id="catalog-heading" className="catalog-title">The VitraFruits product catalogue</h2>
          <p className="catalog-text reveal">
            Browse the full range of citrus wheels, dried fruit and vegetable powders, with details for bulk orders.
          </p>

          <div className="catalog-actions reveal">
            <a className="btn catalog-open" href="catalog.html">Open the catalogue</a>
            <a className="catalog-download" href="/VitraFruits-Profile.pdf" download>Download the PDF</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CatalogTeaser;
