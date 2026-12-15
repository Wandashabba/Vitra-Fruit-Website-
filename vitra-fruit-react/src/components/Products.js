import React, { useEffect, useMemo, useState } from 'react';

const aboutUsJpg = '/images/about-us.jpg';
const aboutUsWebp = '/images/about-us.webp';
const aboutUsAvif = '/images/about-us.avif';
const proudlySALogo = '/images/ProudlySA_Member_Logo 2.webp';

const favouriteProducts = [
  {
    name: 'Lemon Slices',
    note: 'Sweet and mellow',
    price: 'R120 – R580',
    href: 'lemon-slices.html',
    imageSrc: '/images/Lemon.png',
    imageAlt: 'Lemon Slices pouch',
    loose: true
  },
  {
    name: 'Orange Slices',
    note: 'Citrus brightness',
    price: 'R120 – R580',
    href: 'orange-slices.html',
    imageSrc: '/images/NewOrangeSlices-Photoroom.webp',
    imageAlt: 'Orange Slices pouch'
  },
  {
    name: 'Grapefruit Slices',
    note: 'Floral and tangy',
    price: 'R120 – R580',
    href: 'grapefruit-slices.html',
    imageSrc: '/images/NewGrapefruitsSlices-Photoroom.webp',
    imageAlt: 'Grapefruit Slices pouch'
  },
  {
    name: 'Lime Slices',
    note: 'Zesty and refreshing',
    price: 'R160 – R1,100',
    href: 'lime-slices.html',
    imageSrc: '/images/LimeSlices1.webp',
    imageAlt: 'Lime Slices pouch',
    tight: true
  }
];

const welcomeOfferLead = 'Enjoy';
const welcomeOfferHighlight = 'free shipping';
const welcomeOfferTail = 'on orders over R850';

function Products() {
  const [searchQuery, setSearchQuery] = useState('');

  const welcomeOfferItems = Array.from({ length: 6 }, (_, index) => index);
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
                    <span className={`crowd-media${product.tight ? ' crowd-media-tight' : ''}${product.loose ? ' crowd-media-loose' : ''}`}>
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
      <section className="welcome-strip" aria-label="Free shipping offer">
        <div className="welcome-strip-viewport">
          <ul className="welcome-strip-track">
            {welcomeOfferItems.map((_, index) => (
              <li
                key={`welcome-offer-${index}`}
                className="welcome-strip-item"
              >
                {welcomeOfferLead}{' '}
                <span className="welcome-strip-highlight">{welcomeOfferHighlight}</span>{' '}
                {welcomeOfferTail}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="featured-products" id="products">
        <div className="container">
          <p className="featured-kicker featured-kicker-top reveal">Our Story</p>
          <div className="featured-products-content founder-layout">
            <div className="founder-text reveal-left">
              <p className="featured-copy">
                Long before sustainability became a global conversation, I understood that food preservation protects dignity, that extending shelf life protects families, and that reducing waste is essential.
              </p>
              <p className="featured-copy">
                VitraFruits rescues surplus and imperfect products through a careful, slow dehydration process. We produce dehydrated citrus wheels, vegetable powders, and crisps, thoughtfully crafted and sold to health-conscious consumers. Our products contain no preservatives and no added sugar, remaining true to their natural integrity.
              </p>
              <p className="featured-copy">
                VitraFruits is deeply personal to me because it does not only reflect how I was raised, it embodies resilience, responsibility, and the enduring belief that food carries effort, labour, land, and rain.
              </p>
              <p className="featured-copy">
                Our story, in every pack, is a philosophy rooted in lived experience and shaped by purpose.
              </p>
              <p className="featured-copy">
                Reducing food waste is not merely a marketing message for VitraFruits, it is my story.
              </p>
              <div className="founder-signoff-block">
                <p className="founder-signoff">
                  Mary Mahuma
                  <span>FOUNDER</span>
                </p>
                <img
                  className="proudly-sa-logo"
                  src={proudlySALogo}
                  alt="Proudly South African member logo"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
            <figure className="about-owner-image reveal-right">
              <picture>
                <source srcSet={aboutUsAvif} type="image/avif" />
                <source srcSet={aboutUsWebp} type="image/webp" />
                <img
                  src={aboutUsJpg}
                  alt="VitraFruits owner with her dehydrated fruit products"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}

/* ── Hover Graphic SVG Components — Fruit Illustrations ── */

export default Products;
