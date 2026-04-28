import { useState, useEffect } from "react";
import { FLY_ALEXA_BRAND_DATA } from "../data/brandData";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Destinations", href: "#destinations" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSmoothScroll = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 999,
          background: scrolled
            ? "rgba(88,28,135,0.98)"
            : "rgba(88,28,135,0.95)",
          backdropFilter: "blur(12px)",
          padding: "0 5%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "70px",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
          transition: "background 0.3s ease",
        }}
      >
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleSmoothScroll(e, "#home")}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.5rem",
            color: "#fff",
            fontWeight: 900,
            letterSpacing: "-0.5px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            textDecoration: "none",
          }}
        >
          <i className="fas fa-plane-departure" style={{ color: "#d4a017" }} />
          Fly <span style={{ color: "#d4a017" }}>Alexa</span>
        </a>

        {/* Desktop Links */}
        <ul
          style={{
            display: "flex",
            gap: "2rem",
            listStyle: "none",
            alignItems: "center",
          }}
          className="nav-desktop-links"
        >
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleSmoothScroll(e, link.href)}
                style={{
                  color: "rgba(255,255,255,0.85)",
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  letterSpacing: "0.3px",
                  transition: "color 0.2s",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => (e.target.style.color = "#d4a017")}
                onMouseLeave={(e) =>
                  (e.target.style.color = "rgba(255,255,255,0.85)")
                }
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href="#contact"
          onClick={(e) => handleSmoothScroll(e, "#contact")}
          className="nav-desktop-cta"
          style={{
            background: "#d4a017",
            color: "#fff",
            padding: "10px 22px",
            borderRadius: "50px",
            fontSize: "0.875rem",
            fontWeight: 600,
            textDecoration: "none",
            transition: "background 0.2s, transform 0.15s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#b8880f";
            e.currentTarget.style.transform = "scale(1.03)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "#d4a017";
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          Get Started
        </a>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          className="nav-hamburger"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            gap: "5px",
            padding: "4px",
          }}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                width: "24px",
                height: "2px",
                background: "#fff",
                borderRadius: "2px",
                display: "block",
                transition: "all 0.3s",
                transform:
                  menuOpen && i === 0
                    ? "rotate(45deg) translate(5px, 5px)"
                    : menuOpen && i === 1
                    ? "scaleX(0)"
                    : menuOpen && i === 2
                    ? "rotate(-45deg) translate(5px, -5px)"
                    : "none",
              }}
            />
          ))}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            position: "fixed",
            top: "70px",
            left: 0,
            right: 0,
            background: "#581c87",
            padding: "1.5rem 5%",
            display: "flex",
            flexDirection: "column",
            gap: "1.2rem",
            zIndex: 998,
            borderBottom: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleSmoothScroll(e, link.href)}
              style={{
                color: "rgba(255,255,255,0.9)",
                fontSize: "1rem",
                fontWeight: 500,
                textDecoration: "none",
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleSmoothScroll(e, "#contact")}
            style={{
              background: "#d4a017",
              color: "#fff",
              padding: "12px",
              borderRadius: "50px",
              textAlign: "center",
              fontWeight: 600,
              marginTop: "0.5rem",
              textDecoration: "none",
            }}
          >
            Get Started
          </a>
        </div>
      )}

      {/* Responsive overrides injected via style tag */}
      <style>{`
        .nav-desktop-links { display: flex !important; }
        .nav-desktop-cta   { display: inline-flex !important; }
        .nav-hamburger     { display: none !important; }

        @media (max-width: 900px) {
          .nav-desktop-links { display: none !important; }
          .nav-desktop-cta   { display: none !important; }
          .nav-hamburger     { display: flex !important; }
        }
      `}</style>
    </>
  );
}
