import React, { useEffect, useMemo, useState } from 'react';


const favouriteProducts = [
  {
    name: 'Lemon Slices',
    note: 'Sweet and mellow',
    price: 'R120 – R580',
    href: 'lemon-slices.html',
    imageSrc: '/images/crowd-lemon.webp',
    imageAlt: 'Lemon Slices pouch'
  },
  {
    name: 'Orange Slices',
    note: 'Citrus brightness',
    price: 'R120 – R580',
    href: 'orange-slices.html',
    imageSrc: '/images/crowd-orange.webp',
    imageAlt: 'Orange Slices pouch'
  },
  {
    name: 'Grapefruit Slices',
    note: 'Floral and tangy',
    price: 'R120 – R580',
    href: 'grapefruit-slices.html',
    imageSrc: '/images/crowd-grapefruit.webp',
    imageAlt: 'Grapefruit Slices pouch'
  },
  {
    name: 'Lime Slices',
    note: 'Zesty and refreshing',
    price: 'R160 – R1,100',
    href: 'lime-slices.html',
    imageSrc: '/images/crowd-lime.webp',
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
      const haystack = [product.name, product.note, product.price]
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
              <p className="crowd-kicker">Free shipping on orders over R850</p>
              <h2 id="crowd-heading" className="crowd-title">Crowd pleasers</h2>
              {normalizedQuery ? (
                <p className="product-search-note">Showing results for "{searchQuery}"</p>
              ) : null}
            </div>
            <a className="crowd-all" href="#products">View all products</a>
          </div>
          <ul className="crowd-grid reveal-stagger" aria-label="Crowd pleasers">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <li key={product.name} className="crowd-item">
                  <a className="crowd-card" href={product.href}>
                    <span className="crowd-media">
                      <img src={product.imageSrc} alt={product.imageAlt} loading="lazy" decoding="async" />
                    </span>
                    <span className="crowd-name">{product.name}</span>
                    <span className="crowd-note">{product.note}</span>
                    <span className="crowd-price">{product.price}</span>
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
          <source srcSet="/images/shipping-band.webp" type="image/webp" />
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
          <p className="ship-band-title">Free shipping on orders over R850</p>
          <p className="ship-band-sub">Delivered across South Africa</p>
        </div>
      </section>
    </>
  );
}

/* ── Hover Graphic SVG Components — Fruit Illustrations ── */

export default Products;
