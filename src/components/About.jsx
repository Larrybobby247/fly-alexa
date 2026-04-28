import { useEffect, useRef } from "react";
import { FLY_ALEXA_BRAND_DATA } from "../data/brandData";

const { about } = FLY_ALEXA_BRAND_DATA;

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 120);
            });
          }
        });
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      style={{ background: "#faf5ff", padding: "90px 5%" }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "4rem",
          alignItems: "center",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
        className="about-grid"
      >
        {/* Image Column */}
        <div className="reveal" style={{ position: "relative" }}>
          <img
            src={about.image}
            alt="Maria Alexandra Nnah — CEO, Fly Alexa"
            style={{
              width: "100%",
              height: "450px",
              objectFit: "cover",
              borderRadius: "20px",
              display: "block",
            }}
          />
          {/* Badge overlay */}
          <div
            style={{
              position: "absolute",
              top: "20px",
              right: "-20px",
              background: "#581c87",
              color: "#fff",
              padding: "14px 18px",
              borderRadius: "12px",
              textAlign: "center",
              boxShadow: "0 12px 40px rgba(88,28,135,0.35)",
            }}
            className="about-badge"
          >
            <strong
              style={{
                display: "block",
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.6rem",
                color: "#d4a017",
              }}
            >
              6+
            </strong>
            <span style={{ fontSize: "0.72rem", opacity: 0.85, letterSpacing: "0.5px" }}>
              Years of
              <br />
              Excellence
            </span>
          </div>
        </div>

        {/* Text Column */}
        <div>
          <div className="reveal section-tag">About Us</div>

          <h2 className="reveal section-title" style={{ marginTop: "0.25rem" }}>
            Powered by Passion,
            <br />
            Guided by Experience
          </h2>

          <p
            className="reveal"
            style={{
              color: "#7c6b97",
              lineHeight: 1.8,
              marginBottom: "1rem",
              fontSize: "0.97rem",
            }}
          >
            {about.shortDescription}
          </p>

          <p
            className="reveal"
            style={{
              color: "#7c6b97",
              lineHeight: 1.8,
              marginBottom: "1.5rem",
              fontSize: "0.97rem",
            }}
          >
            <strong style={{ color: "#1a0a2e" }}>Our mission: </strong>
            {about.mission}
          </p>

          {/* Values */}
          <div
            className="reveal"
            style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "2rem" }}
          >
            {about.values.map((val) => (
              <span
                key={val}
                style={{
                  background: "#ede9fe",
                  color: "#581c87",
                  padding: "8px 18px",
                  borderRadius: "50px",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <i className="fas fa-check" style={{ fontSize: "0.7rem" }} />
                {val}
              </span>
            ))}
          </div>

          <div className="reveal">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              style={{
                background: "#581c87",
                color: "#fff",
                padding: "13px 28px",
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
                e.currentTarget.style.background = "#9333ea";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#581c87";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <i className="fas fa-phone" />
              Talk to Us
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .section-tag {
          display: inline-block;
          background: #ede9fe;
          color: #581c87;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          padding: 6px 16px;
          border-radius: 50px;
          margin-bottom: 1rem;
        }
        .section-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(1.8rem, 3vw, 2.6rem);
          color: #1a0a2e;
          font-weight: 900;
          line-height: 1.25;
          margin-bottom: 0.75rem;
        }
        .reveal {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.65s ease, transform 0.65s ease;
        }
        .reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
          .about-badge {
            right: 10px !important;
          }
        }
      `}</style>
    </section>
  );
}
