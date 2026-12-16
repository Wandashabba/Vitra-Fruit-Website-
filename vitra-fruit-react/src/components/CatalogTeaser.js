import React from 'react';

function CatalogTeaser() {
  const variant = (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('catalog')) || 'current';
  return (
    <section className="catalog-teaser" id="catalogue" aria-labelledby="catalog-heading">
      <div className="catalog-teaser-inner">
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
          <span className="book-hint">Open the catalogue</span>
        </a>

        {variant === 'a' && (
          <div className="catalog-copy catalog-copy-a">
            <p className="catalog-kicker reveal">Catalogue</p>
            <h2 id="catalog-heading" className="catalog-title">The VitraFruits product catalogue</h2>
            <p className="catalog-text reveal">
              Browse the full range of citrus wheels, dried fruit and vegetable powders, with details for bulk orders.
            </p>
            <dl className="catalog-facts reveal">
              <div><dt>Inside</dt><dd>12 products</dd></div>
              <div><dt>Pages</dt><dd>17</dd></div>
              <div><dt>Format</dt><dd>Online or PDF, 6 MB</dd></div>
            </dl>
            <div className="catalog-links reveal">
              <a className="catalog-arrow-link" href="catalog.html">Open the catalogue <span aria-hidden="true">→</span></a>
              <a className="catalog-arrow-link" href="/VitraFruits-Profile.pdf" download>Download the PDF <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        )}

        {variant === 'b' && (
          <div className="catalog-copy catalog-copy-b">
            <p className="catalog-kicker reveal">Catalogue</p>
            <h2 id="catalog-heading" className="catalog-title">The VitraFruits product catalogue</h2>
            <p className="catalog-text reveal">
              Browse the full range of citrus wheels, dried fruit and vegetable powders, with details for bulk orders.
            </p>
            <div className="catalog-actions-b reveal">
              <a href="catalog.html" className="catalog-oval-cta">
                <span className="catalog-oval" aria-hidden="true">open</span>
                <span className="catalog-oval-label">The catalogue</span>
              </a>
              <a className="catalog-download" href="/VitraFruits-Profile.pdf" download>Download the PDF</a>
            </div>
          </div>
        )}

        {variant === 'c' && (
          <div className="catalog-copy catalog-copy-c">
            <h2 id="catalog-heading" className="catalog-title">The VitraFruits product catalogue</h2>
            <p className="catalog-text reveal">
              Browse the full range of citrus wheels, dried fruit and vegetable powders, with details for bulk orders.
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
        )}

        {variant === 'current' && (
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
          )}
      </div>
    </section>
  );
}

export default CatalogTeaser;
