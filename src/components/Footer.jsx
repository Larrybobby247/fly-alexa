import { FLY_ALEXA_BRAND_DATA } from "../data/brandData";

const { contact, services } = FLY_ALEXA_BRAND_DATA;

const FOOTER_LINKS = [
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Destinations", href: "#destinations" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const SOCIALS = [
  { icon: "fa-brands fa-instagram", href: contact.socials.instagram },
  { icon: "fa-brands fa-facebook-f", href: contact.socials.facebook },
  { icon: "fa-brands fa-x-twitter", href: contact.socials.twitter },
  { icon: "fa-brands fa-whatsapp", href: contact.whatsappLink },
];

export default function Footer() {
  const handleScroll = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        background: "#1a0a2e",
        color: "rgba(255,255,255,0.65)",
        padding: "60px 5% 30px",
      }}
    >
      {/* Top section */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr",
          gap: "3rem",
          maxWidth: "1200px",
          margin: "0 auto 3rem",
        }}
        className="footer-grid"
      >
        {/* Brand column */}
        <div>
          <div
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "1.5rem",
              color: "#fff",
              fontWeight: 900,
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "1rem",
            }}
          >
            <i className="fas fa-plane-departure" style={{ color: "#d4a017" }} />
            Fly <span style={{ color: "#d4a017" }}>Alexa</span>
          </div>
          <p
            style={{
              fontSize: "0.87rem",
              lineHeight: 1.75,
              maxWidth: "300px",
              marginBottom: "1.5rem",
            }}
          >
            {contact.footerDescription}
          </p>
          {/* Socials */}
          <div style={{ display: "flex", gap: "10px" }}>
            {SOCIALS.map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  border: "1px solid rgba(255,255,255,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "rgba(255,255,255,0.7)",
                  fontSize: "0.85rem",
                  textDecoration: "none",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#581c87";
                  e.currentTarget.style.borderColor = "#581c87";
                  e.currentTarget.style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
                  e.currentTarget.style.color = "rgba(255,255,255,0.7)";
                }}
              >
                <i className={s.icon} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4
            style={{
              color: "#fff",
              fontSize: "0.9rem",
              fontWeight: 700,
              letterSpacing: "0.5px",
              marginBottom: "1.2rem",
              textTransform: "uppercase",
            }}
          >
            Quick Links
          </h4>
          <ul style={{ listStyle: "none" }}>
            {FOOTER_LINKS.map((link) => (
              <li key={link.href} style={{ marginBottom: "0.7rem" }}>
                <a
                  href={link.href}
                  onClick={(e) => handleScroll(e, link.href)}
                  style={{
                    color: "rgba(255,255,255,0.6)",
                    fontSize: "0.87rem",
                    textDecoration: "none",
                    transition: "color 0.2s",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#d4a017")}
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "rgba(255,255,255,0.6)")
                  }
                >
                  <i
                    className="fas fa-chevron-right"
                    style={{ fontSize: "0.6rem", opacity: 0.6 }}
                  />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4
            style={{
              color: "#fff",
              fontSize: "0.9rem",
              fontWeight: 700,
              letterSpacing: "0.5px",
              marginBottom: "1.2rem",
              textTransform: "uppercase",
            }}
          >
            Services
          </h4>
          <ul style={{ listStyle: "none" }}>
            {services.map((s) => (
              <li key={s.id} style={{ marginBottom: "0.7rem" }}>
                <a
                  href="#services"
                  onClick={(e) => handleScroll(e, "#services")}
                  style={{
                    color: "rgba(255,255,255,0.6)",
                    fontSize: "0.87rem",
                    textDecoration: "none",
                    transition: "color 0.2s",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#d4a017")}
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "rgba(255,255,255,0.6)")
                  }
                >
                  <i
                    className="fas fa-chevron-right"
                    style={{ fontSize: "0.6rem", opacity: 0.6 }}
                  />
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.08)",
          paddingTop: "1.5rem",
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "0.75rem",
        }}
      >
        <p style={{ fontSize: "0.8rem" }}>
          © {currentYear} Fly Alexa Travel Agency. All rights reserved.
        </p>
        <p style={{ fontSize: "0.8rem" }}>
          Designed with <span style={{ color: "#d4a017" }}>♥</span> in Lagos, Nigeria
        </p>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </footer>
  );
}
