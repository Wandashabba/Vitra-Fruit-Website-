import React from 'react';

function CatalogTeaser() {
  return (
    <section className="catalog-teaser" id="catalogue" aria-labelledby="catalog-heading">
      <div className="catalog-inner">
        <div className="catalog-head reveal">
          <h2 id="catalog-heading" className="catalog-title">The product catalogue</h2>
          <a className="crowd-all" href="catalog.html">Open the catalogue</a>
        </div>
        <div className="catalog-row">
        <a className="catalog-book" href="catalog.html" aria-label="Open the product catalogue">
            <span className="book">
              <span className="book-back" aria-hidden="true" />
              <span className="book-spine" aria-hidden="true" />
              <span className="book-edge book-edge-right" aria-hidden="true" />
              <span className="book-edge book-edge-top" aria-hidden="true" />
              <span className="book-pages">
                <img src="/images/catalog/pdf-p06.webp" alt="Catalogue page: Lemon" loading="lazy" decoding="async" />
              </span>
              <span className="book-cover">
                <span className="book-cover-front">
                  <img src="/images/catalog/pdf-p01.webp" alt="VitraFruits product catalogue cover" loading="lazy" decoding="async" />
                  <span className="book-cover-shade" aria-hidden="true" />
                  <span className="book-cover-sheen" aria-hidden="true" />
                </span>
                <span className="book-cover-back" aria-hidden="true">
                  <img src="/images/catalog/pdf-p05.webp" alt="" loading="lazy" decoding="async" />
                </span>
              </span>
              <span className="book-shadow" aria-hidden="true" />
            </span>
          </a>
          <div className="catalog-copy">
            <p className="catalog-text reveal">
              Browse the full range of citrus wheels, dehydrated fruit and vegetable powders, with details for bulk orders.
            </p>
            <ul className="catalog-index reveal">
              <li><span className="catalog-index-label">Fruits</span><span className="catalog-index-value">Lemon, lime, orange, grapefruit, pineapple, apple, pear, cocktail mix</span></li>
              <li><span className="catalog-index-label">Vegetables</span><span className="catalog-index-value">Beetroot, butternut, carrot and spinach powders</span></li>
              <li><span className="catalog-index-label">Orders</span><span className="catalog-index-value">Bulk pricing on request</span></li>
            </ul>
            <div className="catalog-actions reveal">
              <a className="btn catalog-open" href="catalog.html">Open the catalogue</a>
              <a className="catalog-download" href="/VitraFruits-Profile.pdf" download>Download the PDF</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CatalogTeaser;
