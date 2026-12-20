import { useEffect, useRef, useState } from "react";
import logo from "./logo.png";
import { Link } from "react-router-dom";
import PopUp from "../../pages/PopUp";


/* ------------------------------------------------------------------ */
/*  DATA – edit links / products here                                  */
/* ------------------------------------------------------------------ */
const LOGO_SRC = logo; // logo.png sits in the same folder as Header.jsx

const companyLinks = [
  { label: "About Us", href: "/about-us" },
  { label: "Director's Message", href: "/directors-message" },
  { label: "Mr. Matthias Aurelian", href: "/mr.-matthias-aurelian" },
];

const productCategories = [
  {
    label: "Production Machines",
    href: "/products/production-machines",
    items: [
      "2 Roller Noodle Making Machine",
      "Automatic 2 in One Bandage & Cotton Packing Machine",
      "Automatic Chapati Making Machine",
      "Automatic Papad Making Machine",
      "Automatic Pasta Making Machine",
    ],
  },
  {
    label: "Bandage Rolling Machines",
    href: "/products/bandage-rolling-machines",
    items: [
      "Bandage Rolling Machine",
      "Automatic Bandage Cutting & Rolling Machine",
      "Cotton Bandage Making Machine",
    ],
  },
  {
    label: "Packaging Machines",
    href: "/products/packaging-machines",
    items: [
      "Shrink Packing Machine",
      "Pouch Packing Machine",
      "Sealing Machine",
      "Automatic Weighing & Packing Machine",
    ],
  },
  {
    label: "Cutting Machines",
    href: "/products/cutting-machines",
    items: [
      "Paper Cutting Machine",
      "Fabric Cutting Machine",
      "Vegetable Cutting Machine",
    ],
  },
  {
    label: "Decorticator Machines",
    href: "/products/decorticator-machines",
    items: [
      "Groundnut Decorticator Machine",
      "Coconut Decorticator Machine",
      "Seed Decorticator Machine",
    ],
  },
  {
    label: "Fencing Machines",
    href: "/products/fencing-machines",
    items: [
      "Chain Link Fencing Machine",
      "Barbed Wire Making Machine",
      "Wire Mesh Machine",
    ],
  },
  {
    label: "Mixture Machines",
    href: "/products/mixture-machines",
    items: [
      "Dough Mixer Machine",
      "Spice Mixer Machine",
      "Ribbon Blender Machine",
    ],
  },
  {
    label: "Milling Machines",
    href: "/products/milling-machines",
    items: [
      "Flour Mill Machine",
      "Spice Pulverizer Machine",
      "Atta Chakki Machine",
    ],
  },
  {
    label: "Grading Machines",
    href: "/products/grading-machines",
    items: [
      "Seed Grading Machine",
      "Grain Cleaning & Grading Machine",
      "Vibro Grading Machine",
    ],
  },
];

const slugify = (s) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/* ------------------------------------------------------------------ */
/*  Small hook: true when viewport is desktop width                    */
/* ------------------------------------------------------------------ */
function useIsDesktop(breakpoint = 992) {
  const query = `(min-width: ${breakpoint}px)`;
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined" ? window.matchMedia(query).matches : true
  );
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = (e) => setIsDesktop(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);
  return isDesktop;
}

const Chevron = ({ dir = "down" }) => (
  <svg className={`sg-chev sg-chev--${dir}`} width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
    <path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  Header                                                             */
/* ------------------------------------------------------------------ */
export default function Header({ active = "Home" }) {
  const isDesktop = useIsDesktop();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null); // "company" | "products" | null
  const [activeCat, setActiveCat] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navRef = useRef(null);
  const searchRef = useRef(null);

  /* close everything on outside click / Escape */
  useEffect(() => {
    const onDown = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpenMenu(null);
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  /* reset mobile state when switching to desktop */
  useEffect(() => {
    if (isDesktop) setMobileOpen(false);
  }, [isDesktop]);

  /* lock body scroll when mobile menu open */
  useEffect(() => {
    document.body.style.overflow = mobileOpen && !isDesktop ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [mobileOpen, isDesktop]);

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  const toggle = (name) => setOpenMenu((m) => (m === name ? null : name));
  const hoverProps = (name) =>
    isDesktop
      ? { onMouseEnter: () => setOpenMenu(name), onMouseLeave: () => setOpenMenu(null) }
      : {};

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  const onSearch = (e) => {
    e.preventDefault();
    if (query.trim()) window.location.href = `/search?q=${encodeURIComponent(query.trim())}`;
  };

  const linkCls = (label) => `sg-link${active === label ? " is-active" : ""}`;

  return (

    <>
      <header className="sg-header">
        <div className="sg-bar">
          {/* ---------- Logo ---------- */}
          <a href="/" className="sg-logo" aria-label="Shreeji yagya foundation">
            <img
              src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1795793864/Shreeji_Yagya_Foundation_Logo_1-removebg-preview.webp"
              alt="Shreeji yagya foundation"
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
          </a>

          {/* ---------- Mobile controls ---------- */}
          <div className="sg-mobile-actions">
            {/* <button
            className="sg-search-btn"
            aria-label="Search"
            onClick={() => setSearchOpen((s) => !s)}
          >
            <SearchIcon />
          </button> */}
            <button
              className={`sg-burger${mobileOpen ? " is-open" : ""}`}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((o) => !o)}
            >
              <span /><span /><span />
            </button>
          </div>

          {/* ---------- Navigation ---------- */}
          <nav
            ref={navRef}
            className={`sg-nav${mobileOpen ? " is-open" : ""}`}
            aria-label="Main navigation"
          >
            <ul className="sg-list">
              <li className="sg-item">
                <a href="/" className={linkCls("Home")} onClick={closeAll}>Home</a>
              </li>

              {/* Company Profile */}
              <li
                className={`sg-item has-drop${openMenu === "company" ? " is-open" : ""}`}
                {...hoverProps("company")}
              >
                <button
                  className={`sg-link sg-link--btn${active === "Company Profile" ? " is-active" : ""}`}
                  aria-haspopup="true"
                  aria-expanded={openMenu === "company"}
                  onClick={() => toggle("company")}
                >
                  Foundation Profile <Chevron />
                </button>
                <ul className="sg-drop">
                  {companyLinks.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} title={l.label} onClick={closeAll}>{l.label}</a>
                    </li>
                  ))}
                </ul>
              </li>

              {/* Products (mega) */}
              {/* <li
              className={`sg-item has-drop${openMenu === "products" ? " is-open" : ""}`}
              {...hoverProps("products")}
            >
              <button
                className={`sg-link sg-link--btn${active === "Products" ? " is-active" : ""}`}
                aria-haspopup="true"
                aria-expanded={openMenu === "products"}
                onClick={() => toggle("products")}
              >
                Products <Chevron />
              </button>

              <div className="sg-mega">
                <ul className="sg-cats">
                  {productCategories.map((cat, i) => {
                    const isCur = activeCat === i;
                    return (
                      <li
                        key={cat.label}
                        className={`sg-cat${isCur ? " is-current" : ""}`}
                        onMouseEnter={() => isDesktop && setActiveCat(i)}
                      >
                        <a
                          href={cat.href}
                          title={cat.label}
                          onClick={(e) => {
                            if (!isDesktop) {
                              e.preventDefault();
                              setActiveCat(isCur ? -1 : i);
                            } else closeAll();
                          }}
                        >
                          <span>{cat.label}</span>
                          <Chevron dir={isDesktop ? "right" : isCur ? "up" : "down"} />
                        </a>

                        {!isDesktop && isCur && (
                          <ul className="sg-sub-inline">
                            {cat.items.map((it) => (
                              <li key={it}>
                                <a href={`${cat.href}/${slugify(it)}`} onClick={closeAll}>{it}</a>
                              </li>
                            ))}
                            <li>
                              <a className="sg-viewall" href={cat.href} onClick={closeAll}>View All</a>
                            </li>
                          </ul>
                        )}
                      </li>
                    );
                  })}
                </ul>

                {isDesktop && productCategories[activeCat] && (
                  <ul className="sg-flyout">
                    {productCategories[activeCat].items.map((it) => (
                      <li key={it}>
                        <a
                          href={`${productCategories[activeCat].href}/${slugify(it)}`}
                          onClick={closeAll}
                        >
                          {it}
                        </a>
                      </li>
                    ))}
                    <li className="sg-viewall-wrap">
                      <a className="sg-viewall" href={productCategories[activeCat].href} onClick={closeAll}>
                        View All
                      </a>
                    </li>
                  </ul>
                )}
              </div>
            </li> */}

              <li className="sg-item">
                <a href="/gallery" className={linkCls("Gallery")} onClick={closeAll}>Gallery</a>
              </li>
              <li className="sg-item">
                <Link to="/videos" className={linkCls("Videos")} onClick={closeAll}>Videos</Link>
              </li>
              <li className="sg-item">
                <Link to="/contact-us" className={linkCls("Contact Us")} onClick={closeAll}>Contact Us</Link>
              </li>
            </ul>

            {/* Desktop search button */}
            {/* <button
            className="sg-search-btn sg-search-btn--desktop"
            aria-label="Search"
            onClick={() => setSearchOpen((s) => !s)}
          >
            <SearchIcon />
          </button> */}
          </nav>
        </div>

        {/* ---------- Search bar ---------- */}
        <form className={`sg-searchbar${searchOpen ? " is-open" : ""}`} onSubmit={onSearch} role="search">
          <input
            ref={searchRef}
            type="search"
            placeholder="Search machines…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            tabIndex={searchOpen ? 0 : -1}
          />
          <button type="submit" tabIndex={searchOpen ? 0 : -1}>Search</button>
        </form>

        {mobileOpen && !isDesktop && <div className="sg-backdrop" onClick={() => setMobileOpen(false)} />}
      </header>

      {/* <PopUp /> */}

    </>

  );
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.6" />
      <path d="m15.5 15.5 5 5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}
