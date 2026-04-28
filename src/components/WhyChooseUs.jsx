import { useEffect, useRef } from "react";
import { FLY_ALEXA_BRAND_DATA } from "../data/brandData";

const { whyChooseUs } = FLY_ALEXA_BRAND_DATA;

export default function WhyChooseUs() {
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
      id="why-us"
      ref={sectionRef}
      style={{ background: "#fff", padding: "90px 5%" }}
    >
      {/* Header */}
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
          Why Fly Alexa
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
          Your Trust, Our Priority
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
          We combine legal expertise, speed, and genuine care to deliver results
          that transform lives.
        </p>
      </div>

      {/* Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "1.5rem",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {whyChooseUs.map((item) => (
          <WhyCard key={item.id} item={item} />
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
        .why-card:hover {
          transform: translateY(-4px) !important;
          box-shadow: 0 16px 48px rgba(88,28,135,0.12) !important;
        }
      `}</style>
    </section>
  );
}

function WhyCard({ item }) {
  return (
    <div
      className="reveal why-card"
      style={{
        background: "#faf5ff",
        borderRadius: "20px",
        padding: "2rem",
        border: "1px solid #ede9fe",
        transition: "all 0.3s ease",
      }}
    >
      <div
        style={{
          width: "52px",
          height: "52px",
          background: "#581c87",
          borderRadius: "12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontSize: "1.3rem",
          marginBottom: "1.2rem",
        }}
      >
        <i className={`fas ${item.icon}`} />
      </div>
      <h3
        style={{
          fontSize: "1rem",
          fontWeight: 700,
          marginBottom: "0.5rem",
          color: "#1a0a2e",
        }}
      >
        {item.title}
      </h3>
      <p style={{ fontSize: "0.87rem", color: "#7c6b97", lineHeight: 1.65 }}>
        {item.desc}
      </p>
    </div>
  );
}
