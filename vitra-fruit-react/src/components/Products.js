import React, { useEffect, useMemo, useState } from 'react';


const favouriteProducts = [
  {
    name: 'Lemon Slices',
    note: 'For teas, seasoning and baking',
    href: 'lemon-slices.html',
    imageSrc: '/images/takealot/lemon-slices-600.webp',
    imageAlt: 'Lemon Slices pouch'
  },
  {
    name: 'Orange Slices',
    note: 'For cocktails, teas and baking',
    href: 'orange-slices.html',
    imageSrc: '/images/takealot/orange-slices-600.webp',
    imageAlt: 'Orange Slices pouch'
  },
  {
    name: 'Grapefruit Slices',
    note: 'For cocktails and teas',
    href: 'grapefruit-slices.html',
    imageSrc: '/images/takealot/grapefruit-slices-600.webp',
    imageAlt: 'Grapefruit Slices pouch'
  },
  {
    name: 'Lime Slices',
    note: 'For stews, teas and marinades',
    href: 'lime-slices.html',
    imageSrc: '/images/takealot/lime-slices-600.webp',
    imageAlt: 'Lime Slices pouch'
  }
];


function Products() {
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = useMemo(() => {
    if (!normalizedQuery) {
      return favouriteProducts;
    }

    return favouriteProducts.filter((product) => {
      const haystack = [product.name, product.note]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [normalizedQuery]);

  useEffect(() => {
    const handleProductSearch = (event) => {
      const nextQuery = event.detail?.query ?? '';
      setSearchQuery(nextQuery);
    };

    window.addEventListener('vitra:product-search', handleProductSearch);
    return () => window.removeEventListener('vitra:product-search', handleProductSearch);
  }, []);

  return (
    <>
      <section className="crowd" id="shop" aria-labelledby="crowd-heading">
        <div className="crowd-inner">
          <div className="crowd-head reveal">
            <div>
              <h2 id="crowd-heading" className="crowd-title">Crowd pleasers</h2>
              {normalizedQuery ? (
                <p className="product-search-note">Showing results for "{searchQuery}"</p>
              ) : null}
            </div>
            <a className="crowd-all" href="catalog.html">View all products</a>
          </div>
          <ul className="crowd-grid" aria-label="Crowd pleasers">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <li key={product.name} className="crowd-item">
                  <a className="crowd-card" href={product.href}>
                    <span className="crowd-media">
                      <img src={product.imageSrc} alt={product.imageAlt} loading="lazy" decoding="async" />
                    </span>
                    <span className="crowd-name">{product.name}</span>
                    <span className="crowd-note">{product.note}</span>
                  </a>
                </li>
              ))
            ) : (
              <li className="product-search-empty">
                <h3>No products match that search yet.</h3>
                <p>Try another term like pear, orange, or hibiscus.</p>
              </li>
            )}
          </ul>
        </div>
      </section>
      <section className="ship-band" aria-label="Free shipping">
        <picture>
          <source srcSet="/images/shipping-band-1100.webp 1100w, /images/shipping-band.webp 1920w" sizes="100vw" type="image/webp" />
          <img
            src="/images/shipping-band.jpg"
            alt=""
            className="ship-band-image"
            loading="lazy"
            decoding="async"
          />
        </picture>
        <div className="ship-band-shade" aria-hidden="true" />
        <div className="ship-band-copy reveal">
          <p className="ship-band-title">Free shipping on orders over R1500</p>
        </div>
      </section>
    </>
  );
}

/* ── Hover Graphic SVG Components — Fruit Illustrations ── */

export default Products;
