import { FLY_ALEXA_BRAND_DATA } from "../data/brandData";

const { hero } = FLY_ALEXA_BRAND_DATA;

export default function Hero() {
  const handleScroll = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#2d0a4e 0%,#581c87 50%,#3b0764 100%)",
        display: "flex",
        alignItems: "center",
        padding: "80px 5% 60px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative orbs */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-100px",
          right: "-100px",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle,rgba(147,51,234,0.25) 0%,transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "-150px",
          left: "-100px",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle,rgba(212,160,23,0.12) 0%,transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "4rem",
          alignItems: "center",
          maxWidth: "1200px",
          margin: "0 auto",
          width: "100%",
          position: "relative",
          zIndex: 2,
        }}
        className="hero-inner"
      >
        {/* Left: Text */}
        <div>
          {/* Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(212,160,23,0.15)",
              border: "1px solid rgba(212,160,23,0.4)",
              color: "#d4a017",
              padding: "8px 16px",
              borderRadius: "50px",
              fontSize: "0.78rem",
              fontWeight: 700,
              letterSpacing: "0.8px",
              textTransform: "uppercase",
              marginBottom: "1.5rem",
            }}
          >
            <i className="fas fa-shield-heart" />
            Verified &amp; NANTA Recognized
          </div>

          {/* Heading */}
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem,4vw,3.2rem)",
              color: "#fff",
              lineHeight: 1.2,
              marginBottom: "1.2rem",
              fontWeight: 900,
            }}
          >
            Seamless Travel,{" "}
            <span style={{ color: "#d4a017" }}>Global Relocation</span>
            <br />
            &amp; Business Excellence
          </h1>

          {/* Description */}
          <p
            style={{
              color: "rgba(255,255,255,0.78)",
              fontSize: "1.05rem",
              lineHeight: 1.75,
              marginBottom: "2rem",
              fontWeight: 300,
            }}
          >
            {hero.description}
          </p>

          {/* CTAs */}
          <div
            style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
          >
            <a
              href="#contact"
              onClick={(e) => handleScroll(e, "#contact")}
              style={{
                background: "#d4a017",
                color: "#fff",
                padding: "14px 28px",
                borderRadius: "50px",
                fontWeight: 600,
                fontSize: "0.95rem",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                transition: "all 0.25s",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#b8880f";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#d4a017";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <i className="fas fa-rocket" />
              {hero.ctaPrimary}
            </a>
            <a
              href="#services"
              onClick={(e) => handleScroll(e, "#services")}
              style={{
                border: "1.5px solid rgba(255,255,255,0.5)",
                color: "#fff",
                padding: "14px 28px",
                borderRadius: "50px",
                fontWeight: 600,
                fontSize: "0.95rem",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "transparent",
                transition: "all 0.25s",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#fff";
                e.currentTarget.style.background = "rgba(255,255,255,0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor =
                  "rgba(255,255,255,0.5)";
                e.currentTarget.style.background = "transparent";
              }}
            >
              <i className="fas fa-briefcase" />
              {hero.ctaSecondary}
            </a>
          </div>

          {/* Stats */}
          <div
            style={{
              display: "flex",
              gap: "2rem",
              marginTop: "2.5rem",
              flexWrap: "wrap",
            }}
          >
            {hero.stats.map((stat) => (
              <div key={stat.label}>
                <span
                  style={{
                    display: "block",
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "1.8rem",
                    color: "#d4a017",
                    fontWeight: 900,
                  }}
                >
                  {stat.value}
                </span>
                <p
                  style={{
                    fontSize: "0.78rem",
                    color: "rgba(255,255,255,0.6)",
                    marginTop: "2px",
                  }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Image */}
        <div
          style={{ position: "relative" }}
          className="hero-image-wrap"
        >
          <img
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=700&auto=format&fit=crop&q=80"
            alt="International flight travel"
            style={{
              width: "100%",
              borderRadius: "20px",
              objectFit: "cover",
              height: "480px",
            }}
          />
          {/* Floating card */}
          <div
            style={{
              position: "absolute",
              bottom: "-20px",
              left: "-20px",
              background: "#fff",
              borderRadius: "12px",
              padding: "16px 20px",
              boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <div
              style={{
                width: "44px",
                height: "44px",
                background: "#ede9fe",
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#581c87",
                fontSize: "1.2rem",
              }}
            >
              <i className="fas fa-check-circle" />
            </div>
            <div>
              <strong
                style={{
                  display: "block",
                  fontSize: "0.9rem",
                  color: "#1a0a2e",
                }}
              >
                Visa Approved!
              </strong>
              <p style={{ fontSize: "0.75rem", color: "#7c6b97", margin: 0 }}>
                UK Student Visa — 2025
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive style */}
      <style>{`
        @media (max-width: 900px) {
          .hero-inner {
            grid-template-columns: 1fr !important;
          }
          .hero-image-wrap {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
