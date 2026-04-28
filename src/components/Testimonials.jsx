import { useEffect, useRef } from "react";
import { FLY_ALEXA_BRAND_DATA } from "../data/brandData";

const { testimonials } = FLY_ALEXA_BRAND_DATA;

export default function Testimonials() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 110);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      style={{
        background: "linear-gradient(135deg,#2d0a4e,#581c87)",
        padding: "90px 5%",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
        <span
          className="reveal"
          style={{
            display: "inline-block",
            background: "rgba(212,160,23,0.15)",
            color: "#d4a017",
            fontSize: "0.75rem",
            fontWeight: 700,
            letterSpacing: "1px",
            textTransform: "uppercase",
            padding: "6px 16px",
            borderRadius: "50px",
            marginBottom: "1rem",
          }}
        >
          Client Stories
        </span>
        <h2
          className="reveal"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(1.8rem,3vw,2.6rem)",
            color: "#fff",
            fontWeight: 900,
            lineHeight: 1.25,
            marginBottom: "0.75rem",
          }}
        >
          What Our Clients Say
        </h2>
        <p
          className="reveal"
          style={{
            color: "rgba(255,255,255,0.65)",
            fontSize: "1rem",
            lineHeight: 1.75,
            maxWidth: "500px",
            margin: "0 auto",
          }}
        >
          Real stories from real people whose journeys we were proud to be part of.
        </p>
      </div>

      {/* Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "1.5rem",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {testimonials.map((t) => (
          <TestiCard key={t.id} testimonial={t} />
        ))}
      </div>

      <style>{`
        .reveal {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.65s ease, transform 0.65s ease;
        }
        .reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }
        .testi-card:hover {
          background: rgba(255,255,255,0.12) !important;
          transform: translateY(-4px) !important;
        }
      `}</style>
    </section>
  );
}

function TestiCard({ testimonial: t }) {
  const stars = "★".repeat(t.rating);

  return (
    <div
      className="reveal testi-card"
      style={{
        background: "rgba(255,255,255,0.07)",
        border: "1px solid rgba(255,255,255,0.12)",
        borderRadius: "20px",
        padding: "1.75rem",
        transition: "all 0.3s ease",
      }}
    >
      {/* Stars */}
      <div
        style={{
          color: "#d4a017",
          marginBottom: "0.8rem",
          fontSize: "0.95rem",
          letterSpacing: "2px",
        }}
      >
        {stars}
      </div>

      {/* Quote */}
      <p
        style={{
          color: "rgba(255,255,255,0.85)",
          fontSize: "0.9rem",
          lineHeight: 1.7,
          marginBottom: "1.2rem",
          fontStyle: "italic",
        }}
      >
        "{t.text}"
      </p>

      {/* Author */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <div
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            background: "linear-gradient(135deg,#9333ea,#d4a017)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontSize: "0.82rem",
            fontWeight: 700,
            flexShrink: 0,
          }}
        >
          {t.initials}
        </div>
        <div>
          <strong
            style={{ display: "block", color: "#fff", fontSize: "0.88rem" }}
          >
            {t.name}
          </strong>
          <span style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.78rem" }}>
            {t.role}
          </span>
        </div>
      </div>
    </div>
  );
}
