import { useMemo, useRef, useState, useEffect } from "react";
import { navLinks } from "../data/siteContent";

const logoJpg = "/images/logo.jpg";
const logoWebp = "/images/logo.webp";
const logoAvif = "/images/logo.avif";

/* the phone menu: one photo row per collection, then the smaller pages */
const menuRows = [
  { key: "citrus", href: "/citrus.html", label: "Citrus", sub: "Wheels and slices" },
  { key: "citrus-powders", href: "/shakers.html", label: "Citrus Powders", sub: "Lemon, orange, grapefruit" },
  { key: "dehydrated", href: "/dehydrated-fruits.html", label: "Dehydrated Fruits", sub: "Apple, pear, pineapple" },
  { key: "vegetable", href: "/vegetable-powders.html", label: "Vegetable Powders", sub: "Beetroot, carrot and more" },
  { key: "lifestyle", href: "/lifestyle.html", label: "Lifestyle", sub: "Hibiscus, teas and juices" },
  { key: "catalogue", href: "/catalog.html", label: "Catalogue", sub: "Turn the pages" }
];
const menuLinks = [
  { href: "/our-story.html", label: "Our story" },
  { href: "/contact.html", label: "Contact" },
  { href: "/faq.html", label: "FAQ" },
  { href: "/shipping.html", label: "Delivery" }
];

function Navbar({ cartCount = 0 }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isOverFilm, setIsOverFilm] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const lastScrollY = useRef(0);
  const navbarRef = useRef(null);
  const searchInputRef = useRef(null);
  const searchDebounceRef = useRef(null);
  const allLinks = useMemo(() => [...navLinks.left, ...navLinks.right], []);
  const sectionLinks = useMemo(
    () =>
      allLinks
        .map((link) => link.href)
        .filter((href) => href.startsWith("#") && href !== "#cart"),
    [allLinks]
  );
  const shopDropdownItems = useMemo(
    () => [
      { label: "Citrus", categoryId: "citrus", href: "citrus.html" },
      { label: "Citrus Powders", categoryId: "citrus-powders", href: "shakers.html" },
      { label: "Dehydrated Fruits", categoryId: "dehydrated-fruits", href: "dehydrated-fruits.html" },
      { label: "Vegetable Powders", categoryId: "vegetable-powders", href: "vegetable-powders.html" },
      { label: "Lifestyle", categoryId: "lifestyle", href: "lifestyle.html" },
      { label: "Catalogue", categoryId: "catalogue", href: "catalog.html" }
    ],
    []
  );
  const searchItems = useMemo(
    () => [
      { label: "Citrus Collection", href: "citrus.html", tags: ["citrus", "collection", "wheels", "slices"] },
      { label: "Citrus Powders", href: "shakers.html", tags: ["citrus", "powders", "shakers"] },
      { label: "Dehydrated Fruits", href: "dehydrated-fruits.html", tags: ["dehydrated", "dried", "fruits", "slices", "apple", "pear", "pineapple"] },
      { label: "Vegetable Powders", href: "vegetable-powders.html", tags: ["vegetable", "powders", "beetroot", "butternut", "carrot", "spinach"] },
      { label: "Lifestyle", href: "lifestyle.html", tags: ["lifestyle", "teas", "juices"] },
      { label: "Product Catalogue", href: "catalog.html", tags: ["catalogue", "catalog", "brochure", "profile", "bulk", "wholesale", "pdf"] },
      { label: "Our Story", href: "our-story.html", tags: ["story", "about", "founder", "mary"] },
      { label: "Lemon Wheels", href: "lemon-wheel.html", tags: ["lemon", "citrus", "wheel", "wheels"] },
      { label: "Orange Wheels", href: "orange-wheel.html", tags: ["orange", "citrus", "wheel", "wheels"] },
      { label: "Lime Wheels", href: "lime-wheel.html", tags: ["lime", "citrus", "wheel", "wheels"] },
      { label: "Grapefruit Wheels", href: "grapefruit-wheel.html", tags: ["grapefruit", "citrus", "wheel", "wheels"] },
      { label: "Lemon Slices", href: "lemon-slices.html", tags: ["lemon", "slices", "citrus"] },
      { label: "Orange Slices", href: "orange-slices.html", tags: ["orange", "slices", "citrus"] },
      { label: "Lime Slices", href: "lime-slices.html", tags: ["lime", "slices", "citrus"] },
      { label: "Grapefruit Slices", href: "grapefruit-slices.html", tags: ["grapefruit", "slices", "citrus"] },
      { label: "Apple Slices", href: "apple-slices.html", tags: ["apple", "slices", "dried", "fruits"] },
      { label: "Pear Slices", href: "pear-slices.html", tags: ["pear", "slices", "dried", "fruits"] },
      { label: "Pineapple Slices", href: "pineapple-slices.html", tags: ["pineapple", "slices", "dried", "fruits", "tropical"] },
      { label: "Hibiscus Flowers", href: "hibiscus-flowers.html", tags: ["hibiscus", "flowers", "lifestyle"] },
      { label: "Hibiscus Juice", href: "lifestyle.html#hibiscus-juice", tags: ["hibiscus", "juice", "juices", "drink", "market", "lifestyle"] },
      { label: "Lemon Powders", href: "lemon-powder.html", tags: ["lemon", "powder", "powders", "citrus"] },
      { label: "Orange Powders", href: "orange-powder.html", tags: ["orange", "powder", "powders", "citrus"] },
      { label: "Grapefruit Powders", href: "grapefruit-powder.html", tags: ["grapefruit", "powder", "powders", "citrus"] },
      { label: "Beetroot Powders", href: "beetroot-powder.html", tags: ["beetroot", "powder", "powders", "vegetable"] },
      { label: "Butternut Powders", href: "butternut-powder.html", tags: ["butternut", "powder", "powders", "vegetable"] },
      { label: "Carrot Powders", href: "carrot-powder.html", tags: ["carrot", "powder", "powders", "vegetable"] },
      { label: "Spinach Powders", href: "spinach-powder.html", tags: ["spinach", "powder", "powders", "vegetable"] },
    ],
    []
  );

  const selectCategory = (categoryId) => {
    window.dispatchEvent(
      new CustomEvent("vitra:select-category", { detail: { categoryId } })
    );
    setActiveHref("#shop");
  };

  const navigateToShop = (categoryId) => {
    selectCategory(categoryId);
    const shopSection = document.querySelector("#shop");
    if (shopSection) {
      shopSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const scrollToShop = () => {
    const shopSection = document.querySelector("#shop");
    if (shopSection) {
      shopSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const triggerSearch = (query, { scroll = false } = {}) => {
    const trimmedQuery = query.trim();
    window.dispatchEvent(
      new CustomEvent("vitra:product-search", { detail: { query: trimmedQuery } })
    );
    if (scroll) {
      setActiveHref("#shop");
      scrollToShop();
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const previousScrollY = lastScrollY.current;

      if (currentScrollY <= 20) {
        setIsVisible(true);
      } else if (currentScrollY > previousScrollY && currentScrollY > 90 && !isOpen) {
        setIsVisible(false);
      } else if (currentScrollY < previousScrollY) {
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isOpen]);

  /* Over the film hero the card goes transparent and the links turn white;
     it also publishes its own height so the hero can slide underneath it. */
  useEffect(() => {
    const updateFilmState = () => {
      const navbar = navbarRef.current;
      if (navbar) {
        document.documentElement.style.setProperty("--nav-h", `${navbar.offsetHeight}px`);
      }
      const film = document.querySelector(".film-hero");
      if (!film) {
        setIsOverFilm(false);
        return;
      }
      const navHeight = navbar ? navbar.offsetHeight : 130;
      setIsOverFilm(window.scrollY < film.offsetTop + film.offsetHeight - navHeight - 40);
    };

    updateFilmState();
    window.addEventListener("scroll", updateFilmState, { passive: true });
    window.addEventListener("resize", updateFilmState);
    return () => {
      window.removeEventListener("scroll", updateFilmState);
      window.removeEventListener("resize", updateFilmState);
    };
  }, []);

  useEffect(() => {
    const updateActiveSection = () => {
      const offset = window.innerWidth >= 1100 ? 140 : 110;
      const scrollTarget = window.scrollY + offset;
      let current = "#home";

      sectionLinks.forEach((href) => {
        const section = document.querySelector(href);
        if (!section) return;
        if (section.offsetTop <= scrollTarget) {
          current = href;
        }
      });

      setActiveHref(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("hashchange", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("hashchange", updateActiveSection);
    };
  }, [sectionLinks]);

  useEffect(() => {
    if (!isOpen && !isSearchOpen) return;

    const handleOutsideClick = (event) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        setIsOpen(false);
        setIsSearchOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        setIsSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick, { passive: true });
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, isSearchOpen]);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  const renderLink = (link, keyPrefix) => {
    if (link.label === "Shop Now") {
      const isActive = activeHref === "#shop";

      return (
        <li key={`${keyPrefix}-${link.label}`} className="nav-item nav-dropdown">
          <button
            className={`nav-link nav-link-dropdown ${isActive ? "active" : ""}`}
            type="button"
            aria-haspopup="true"
          >
            <span>{link.label}</span>
            <span className="nav-caret" aria-hidden="true">▾</span>
          </button>
          <ul className="nav-dropdown-menu">
            {shopDropdownItems.map((item) => (
              <li key={item.categoryId}>
                <a
                  className="nav-dropdown-link"
                  href={item.href || "#shop"}
                  onClick={(event) => {
                    if (item.href) {
                      return;
                    }
                    event.preventDefault();
                    navigateToShop(item.categoryId);
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </li>
      );
    }

    const isCart = link.label.toLowerCase() === "cart";
    const isActive = !isCart && activeHref === link.href;

    return (
      <li key={`${keyPrefix}-${link.label}`} className="nav-item">
        <a
          className={`nav-link ${isCart ? "cart-link" : ""} ${isActive ? "active" : ""}`}
          href={link.href}
        >
          {isCart && (
            <svg className="nav-cart-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path
                d="M3 5h2l1.3 7.3a2 2 0 0 0 2 1.7h7.2a2 2 0 0 0 1.9-1.4l1.4-4.8H7.2"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="9.2" cy="18.4" r="1.4" fill="currentColor" />
              <circle cx="16.6" cy="18.4" r="1.4" fill="currentColor" />
            </svg>
          )}
          <span>{link.label}</span>
          {isCart && cartCount > 0 && <span className="nav-count">{cartCount}</span>}
        </a>
      </li>
    );
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    triggerSearch(searchQuery, { scroll: true });
    if (window.innerWidth < 1100) {
      setIsSearchOpen(false);
    }
  };

  const handleSearchChange = (event) => {
    const nextQuery = event.target.value;
    setSearchQuery(nextQuery);
    if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current);
    searchDebounceRef.current = setTimeout(() => {
      triggerSearch(nextQuery);
    }, 150);
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredSearchItems = useMemo(() => {
    if (!normalizedQuery) {
      return [];
    }
    return searchItems
      .filter((item) => {
        const haystack = [item.label, ...(item.tags || [])].join(" ").toLowerCase();
        return haystack.includes(normalizedQuery);
      })
  }, [normalizedQuery, searchItems]);

  return (
    <div
      id="wrapper-navbar"
      className={[
        !isVisible && !isOpen ? "is-hidden" : "",
        isOverFilm ? "is-over-film" : ""
      ].join(" ").trim()}
    >
      <nav ref={navbarRef} className="navbar" aria-label="Main Navigation">
        <div className="container navbar-container">
          <ul className="navbar-menu navbar-left">
            {navLinks.left.map((link) => renderLink(link, "left"))}
          </ul>

          <a className="navbar-logo" href="#home">
            <picture>
              <source srcSet={logoAvif} type="image/avif" />
              <source srcSet={logoWebp} type="image/webp" />
              <img src={logoJpg} alt="VitraFruits logo" />
            </picture>
          </a>

          <ul className="navbar-menu navbar-right">
            {navLinks.right.map((link) => renderLink(link, "right"))}
            <li className="nav-item nav-item-icon">
              <button
                className="nav-icon-button nav-search-button"
                type="button"
                aria-label="Search products"
                aria-expanded={isSearchOpen}
                aria-controls="nav-search-panel"
                onClick={() => setIsSearchOpen((current) => !current)}
              >
                <svg className="nav-search-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M16.3 16.3L21 21" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>
            </li>
          </ul>

          <div className="navbar-mobile-start">
            <button
              className={`navbar-toggler ${isOpen ? "is-open" : ""}`}
              type="button"
              aria-expanded={isOpen}
              aria-label="Toggle navigation"
              onClick={() => setIsOpen((current) => !current)}
            >
              <span className="navbar-toggler-icon">
                <span className="toggler-line" />
                <span className="toggler-line" />
                <span className="toggler-line" />
              </span>
            </button>
            <a
              className="nav-icon-link nav-shop-link"
              href="cart.html"
              aria-label="View cart"
            >
              <svg className="nav-shop-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path
                  d="M6 7h12l-1 12.2a2 2 0 0 1-2 1.8H9a2 2 0 0 1-2-1.8L6 7z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 7V5.2A3 3 0 0 1 12 2.2A3 3 0 0 1 15 5.2V7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>

          <div className="navbar-actions">
            <button
              className="nav-icon-button nav-search-button"
              type="button"
              aria-label="Search products"
              aria-expanded={isSearchOpen}
              aria-controls="nav-search-panel"
              onClick={() => setIsSearchOpen((current) => !current)}
            >
              <svg className="nav-search-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                <path d="M16.3 16.3L21 21" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
            <a className="nav-icon-link nav-cart-link" href="cart.html" aria-label="View cart">
              <svg className="nav-cart-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path
                  d="M3 5h2l1.3 7.3a2 2 0 0 0 2 1.7h7.2a2 2 0 0 0 1.9-1.4l1.4-4.8H7.2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="9.2" cy="18.4" r="1.4" fill="currentColor" />
                <circle cx="16.6" cy="18.4" r="1.4" fill="currentColor" />
              </svg>
              {cartCount > 0 && <span className="nav-count">{cartCount}</span>}
            </a>
          </div>

          <div
            id="nav-search-panel"
            className={`nav-search-panel ${isSearchOpen ? "is-open" : ""}`}
            role="search"
          >
            <form className="nav-search-form" onSubmit={handleSearchSubmit}>
              <input
                ref={searchInputRef}
                className="nav-search-input"
                type="search"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search products..."
                aria-label="Search products"
              />
              <button className="nav-search-submit" type="submit">Search</button>
              <button
                className="nav-search-clear"
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  triggerSearch("");
                }}
              >
                Clear
              </button>
            </form>
            {normalizedQuery ? (
              <div className="nav-search-results" role="list" aria-live="polite">
                {filteredSearchItems.length ? (
                  filteredSearchItems.map((item) => (
                    <a key={item.href} className="nav-search-result" href={item.href} role="listitem">
                      {item.label}
                    </a>
                  ))
                ) : (
                  <div className="nav-search-empty">No products found.</div>
                )}
              </div>
            ) : null}
          </div>

          <div className={`mobile-nav ${isOpen ? "is-open" : ""}`}>
            <p className="menu-kicker">Shop the range</p>
            <ul className="menu-rows">
              {menuRows.map((row, index) => (
                <li key={row.key} style={{ "--i": index }}>
                  <a
                    className="menu-row"
                    href={row.href}
                    style={{ "--img": `url('/images/menu/${row.key}.webp')` }}
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="menu-row-copy">
                      <span className="menu-row-label">{row.label}</span>
                      <span className="menu-row-sub">{row.sub}</span>
                    </span>
                    <span className="menu-row-go">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14" />
                        <path d="M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <ul className="menu-links">
              {menuLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
