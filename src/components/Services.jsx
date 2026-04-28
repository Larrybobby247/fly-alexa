import { useEffect, useRef, useState } from "react";
import { FLY_ALEXA_BRAND_DATA } from "../data/brandData";

const { services } = FLY_ALEXA_BRAND_DATA;

function ServiceCard({ service, delay }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="reveal service-card"
      style={{
        background: "#fff",
        border: hovered ? "1px solid #9333ea" : "1px solid #ede9fe",
        borderRadius: "20px",
        padding: "2rem 1.5rem",
        transition: "all 0.3s ease",
        cursor: "default",
        position: "relative",
        overflow: "hidden",
        transform: hovered ? "translateY(-5px)" : "translateY(0)",
        boxShadow: hovered
          ? "0 16px 48px rgba(88,28,135,0.14)"
          : "0 2px 12px rgba(88,28,135,0.05)",
        transitionDelay: `${delay}ms`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top accent bar */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "3px",
          background: "linear-gradient(90deg,#581c87,#9333ea)",
          transform: hovered ? "scaleX(1)" : "scaleX(0)",
          transformOrigin: "left",
          transition: "transform 0.35s ease",
        }}
      />

      {/* Icon */}
      <div
        style={{
          width: "56px",
          height: "56px",
          background: hovered ? "#581c87" : "#ede9fe",
          borderRadius: "14px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: hovered ? "#fff" : "#581c87",
          fontSize: "1.4rem",
          marginBottom: "1.2rem",
          transition: "all 0.3s",
        }}
      >
        <i className={`fas ${service.icon}`} />
      </div>

      <h3
        style={{
          fontSize: "1.05rem",
          fontWeight: 700,
          marginBottom: "0.5rem",
          color: "#1a0a2e",
        }}
      >
        {service.title}
      </h3>
      <p
        style={{
          fontSize: "0.87rem",
          color: "#7c6b97",
          lineHeight: 1.65,
        }}
      >
        {service.desc}
      </p>
    </div>
  );
}

export default function Services() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 100);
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
    <section id="services" ref={sectionRef} style={{ background: "#fff", padding: "90px 5%" }}>
      {/* Section header */}
      <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
        <span
          className="reveal"
          style={{
            display: "inline-block",
            background: "#ede9fe",
            color: "#581c87",
            fontSize: "0.75rem",
            fontWeight: 700,
            letterSpacing: "1px",
            textTransform: "uppercase",
            padding: "6px 16px",
            borderRadius: "50px",
            marginBottom: "1rem",
          }}
        >
          What We Offer
        </span>
        <h2
          className="reveal"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(1.8rem,3vw,2.6rem)",
            color: "#1a0a2e",
            fontWeight: 900,
            lineHeight: 1.25,
            marginBottom: "0.75rem",
          }}
        >
          Our Expert Services
        </h2>
        <p
          className="reveal"
          style={{
            color: "#7c6b97",
            fontSize: "1rem",
            lineHeight: 1.75,
            maxWidth: "520px",
            margin: "0 auto",
          }}
        >
          From visa processing to CAC registration — we handle it all with precision and transparency.
        </p>
      </div>

      {/* Cards grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "1.5rem",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {services.map((service, i) => (
          <ServiceCard key={service.id} service={service} delay={i * 80} />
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
      `}</style>
    </section>
  );
}
