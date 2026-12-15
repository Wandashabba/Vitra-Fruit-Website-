import React, { useEffect, useMemo, useState } from 'react';

const proudlySALogo = '/images/ProudlySA_Member_Logo 2.webp';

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
  const [isStoryOpen, setIsStoryOpen] = useState(false);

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
      <section className="story" id="about" aria-labelledby="story-heading">
        <div className="story-media reveal-left">
          <picture>
            <source srcSet="/images/story-cocktail.webp" type="image/webp" />
            <img
              src="/images/story-cocktail.jpg"
              alt="A cocktail garnished with a dehydrated citrus wheel"
              loading="lazy"
              decoding="async"
            />
          </picture>
        </div>
        <div className="story-body reveal-right">
          <p className="story-kicker">Our story</p>
          <blockquote id="story-heading" className="story-quote">
            “Preserving flavour is how we honour the land, the labour, and the families behind every harvest.”
          </blockquote>
          <p className="story-copy">
            A proudly South African, black female-owned business founded in Cape Town with roots in Pretoria. We dehydrate premium fruit and vegetables into slices, wheels and powders that keep flavour and value, and cut food waste along the way.
          </p>
          <button
            type="button"
            className="story-more"
            aria-expanded={isStoryOpen}
            aria-controls="story-full"
            onClick={() => setIsStoryOpen((open) => !open)}
          >
            {isStoryOpen ? 'Close the full story' : 'Read the full story'}
          </button>
          <div id="story-full" className="story-full" hidden={!isStoryOpen}>
            <p className="story-copy">
              Long before sustainability became a global conversation, I understood that food preservation protects dignity, that extending shelf life protects families, and that reducing waste is essential.
            </p>
            <p className="story-copy">
              VitraFruits rescues surplus and imperfect products through a careful, slow dehydration process. We produce dehydrated citrus wheels, vegetable powders, and crisps, thoughtfully crafted and sold to health-conscious consumers. Our products contain no preservatives and no added sugar, remaining true to their natural integrity.
            </p>
            <p className="story-copy">
              VitraFruits is deeply personal to me because it does not only reflect how I was raised, it embodies resilience, responsibility, and the enduring belief that food carries effort, labour, land, and rain.
            </p>
            <p className="story-copy">
              Reducing food waste is not merely a marketing message for VitraFruits, it is my story.
            </p>
            <div className="story-signoff">
              <p className="story-founder">
                Mary Mahuma
                <span>Founder</span>
              </p>
              <img
                className="story-sa-logo"
                src={proudlySALogo}
                alt="Proudly South African member logo"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ── Hover Graphic SVG Components — Fruit Illustrations ── */

export default Products;
