import { useEffect, useRef, useState } from "react";
import { FLY_ALEXA_BRAND_DATA } from "../data/brandData";

const { contact, services } = FLY_ALEXA_BRAND_DATA;

const CONTACT_ITEMS = [
  {
    icon: "fa-phone",
    label: "Phone",
    value: contact.phones[0],
    href: `tel:${contact.phones[0]}`,
  },
  {
    icon: "fa-envelope",
    label: "Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
  },
  {
    icon: "fa-location-dot",
    label: "Address",
    value: contact.address,
    href: null,
  },
];

const SOCIALS = [
  { icon: "fa-brands fa-instagram", href: contact.socials.instagram, bg: "#581c87" },
  { icon: "fa-brands fa-facebook-f", href: contact.socials.facebook, bg: "#581c87" },
  { icon: "fa-brands fa-x-twitter", href: contact.socials.twitter, bg: "#581c87" },
  { icon: "fa-brands fa-whatsapp", href: contact.whatsappLink, bg: "#25d366" },
];

export default function Contact() {
  const sectionRef = useRef(null);
  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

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

  const handleChange = (e) =>
    setFormState({ ...formState, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  };

  const inputStyle = {
    width: "100%",
    border: "1.5px solid #ede9fe",
    borderRadius: "12px",
    padding: "12px 14px",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.9rem",
    color: "#1a0a2e",
    outline: "none",
    background: "#faf5ff",
    transition: "border-color 0.2s",
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      style={{ background: "#f8f5ff", padding: "90px 5%" }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "4rem",
          alignItems: "start",
        }}
        className="contact-grid"
      >
        {/* Left: Info */}
        <div>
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
            Get In Touch
          </span>
          <h2
            className="reveal"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.7rem,3vw,2.4rem)",
              color: "#1a0a2e",
              fontWeight: 900,
              lineHeight: 1.25,
              marginBottom: "0.75rem",
            }}
          >
            Ready to Begin Your Journey?
          </h2>
          <p
            className="reveal"
            style={{
              color: "#7c6b97",
              lineHeight: 1.75,
              marginBottom: "1.8rem",
              fontSize: "0.97rem",
            }}
          >
            Reach out to us today and let's make your relocation, visa, or
            business registration dream a reality.
          </p>

          {/* Contact items */}
          {CONTACT_ITEMS.map((item) => (
            <div
              key={item.label}
              className="reveal"
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "14px",
                marginBottom: "1.2rem",
              }}
            >
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  background: "#581c87",
                  borderRadius: "10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontSize: "1rem",
                  flexShrink: 0,
                }}
              >
                <i className={`fas ${item.icon}`} />
              </div>
              <div>
                <strong
                  style={{
                    display: "block",
                    fontSize: "0.88rem",
                    color: "#1a0a2e",
                    marginBottom: "2px",
                  }}
                >
                  {item.label}
                </strong>
                {item.href ? (
                  <a
                    href={item.href}
                    style={{
                      fontSize: "0.85rem",
                      color: "#581c87",
                      lineHeight: 1.5,
                    }}
                  >
                    {item.value}
                  </a>
                ) : (
                  <span
                    style={{ fontSize: "0.85rem", color: "#7c6b97", lineHeight: 1.5 }}
                  >
                    {item.value}
                  </span>
                )}
              </div>
            </div>
          ))}

          {/* Socials */}
          <div
            className="reveal"
            style={{ display: "flex", gap: "12px", marginTop: "1.5rem" }}
          >
            {SOCIALS.map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: s.bg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontSize: "0.95rem",
                  textDecoration: "none",
                  transition: "transform 0.2s, opacity 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.12)";
                  e.currentTarget.style.opacity = "0.88";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.opacity = "1";
                }}
              >
                <i className={s.icon} />
              </a>
            ))}
          </div>
        </div>

        {/* Right: Form */}
        <div
          className="reveal"
          style={{
            background: "#fff",
            borderRadius: "20px",
            padding: "2rem",
            border: "1px solid #ede9fe",
          }}
        >
          <h3
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "1.3rem",
              marginBottom: "1.5rem",
              color: "#1a0a2e",
            }}
          >
            Send Us a Message
          </h3>

          <form onSubmit={handleSubmit}>
            {/* Name row */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "1rem",
                marginBottom: "1.2rem",
              }}
              className="form-row"
            >
              <div>
                <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, color: "#1a0a2e", marginBottom: "6px" }}>
                  First Name
                </label>
                <input
                  style={inputStyle}
                  name="firstName"
                  value={formState.firstName}
                  onChange={handleChange}
                  placeholder="e.g. Chidi"
                  onFocus={(e) => (e.target.style.borderColor = "#9333ea")}
                  onBlur={(e) => (e.target.style.borderColor = "#ede9fe")}
                />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, color: "#1a0a2e", marginBottom: "6px" }}>
                  Last Name
                </label>
                <input
                  style={inputStyle}
                  name="lastName"
                  value={formState.lastName}
                  onChange={handleChange}
                  placeholder="e.g. Okafor"
                  onFocus={(e) => (e.target.style.borderColor = "#9333ea")}
                  onBlur={(e) => (e.target.style.borderColor = "#ede9fe")}
                />
              </div>
            </div>

            {/* Email */}
            <div style={{ marginBottom: "1.2rem" }}>
              <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, color: "#1a0a2e", marginBottom: "6px" }}>
                Email Address
              </label>
              <input
                style={inputStyle}
                type="email"
                name="email"
                value={formState.email}
                onChange={handleChange}
                placeholder="you@example.com"
                onFocus={(e) => (e.target.style.borderColor = "#9333ea")}
                onBlur={(e) => (e.target.style.borderColor = "#ede9fe")}
              />
            </div>

            {/* Phone */}
            <div style={{ marginBottom: "1.2rem" }}>
              <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, color: "#1a0a2e", marginBottom: "6px" }}>
                Phone Number
              </label>
              <input
                style={inputStyle}
                type="tel"
                name="phone"
                value={formState.phone}
                onChange={handleChange}
                placeholder="+234 ..."
                onFocus={(e) => (e.target.style.borderColor = "#9333ea")}
                onBlur={(e) => (e.target.style.borderColor = "#ede9fe")}
              />
            </div>

            {/* Service */}
            <div style={{ marginBottom: "1.2rem" }}>
              <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, color: "#1a0a2e", marginBottom: "6px" }}>
                Service Interested In
              </label>
              <select
                style={{ ...inputStyle, cursor: "pointer" }}
                name="service"
                value={formState.service}
                onChange={handleChange}
                onFocus={(e) => (e.target.style.borderColor = "#9333ea")}
                onBlur={(e) => (e.target.style.borderColor = "#ede9fe")}
              >
                <option value="">Select a service...</option>
                {services.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Message */}
            <div style={{ marginBottom: "1.5rem" }}>
              <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 600, color: "#1a0a2e", marginBottom: "6px" }}>
                Message
              </label>
              <textarea
                style={{ ...inputStyle, resize: "vertical", minHeight: "100px" }}
                name="message"
                value={formState.message}
                onChange={handleChange}
                placeholder="Tell us about your travel goals or business needs..."
                onFocus={(e) => (e.target.style.borderColor = "#9333ea")}
                onBlur={(e) => (e.target.style.borderColor = "#ede9fe")}
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              style={{
                width: "100%",
                background: submitted ? "#16a34a" : "#581c87",
                color: "#fff",
                border: "none",
                padding: "14px",
                borderRadius: "50px",
                fontSize: "0.95rem",
                fontWeight: 600,
                cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
                transition: "background 0.3s, transform 0.2s",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
              }}
              onMouseEnter={(e) => {
                if (!submitted) e.currentTarget.style.background = "#9333ea";
              }}
              onMouseLeave={(e) => {
                if (!submitted) e.currentTarget.style.background = "#581c87";
              }}
            >
              <i className={`fas ${submitted ? "fa-check" : "fa-paper-plane"}`} />
              {submitted ? "Message Sent!" : "Send Message"}
            </button>
          </form>
        </div>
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
        @media (max-width: 900px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
          .form-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
