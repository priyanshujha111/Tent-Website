import React, { useState, useEffect } from "react";
import pandal1 from "../assets/pandal1.jpg";

const About = ({ setPage }) => {
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Poppins:wght@300;400;600&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
    setTimeout(() => setHeaderVisible(true), 100);
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #eff6ff 0%, #eef2ff 100%)",
        fontFamily: "'Poppins', sans-serif",
        color: "#1e3a8a",
        overflowX: "hidden",
        position: "relative",
      }}
    >
      {/* BG Pattern */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 50px, rgba(37,99,235,0.025) 50px, rgba(37,99,235,0.025) 51px), repeating-linear-gradient(-45deg, transparent, transparent 50px, rgba(37,99,235,0.025) 50px, rgba(37,99,235,0.025) 51px)`,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "fixed",
          top: "-200px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "800px",
          height: "500px",
          background:
            "radial-gradient(ellipse, rgba(37,99,235,0.15) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div style={{ position: "relative", zIndex: 1 }}>
        {/* HEADER */}
        <header
          style={{
            textAlign: "center",
            padding: "70px 24px 40px",
            background:
              "linear-gradient(180deg, rgba(219,234,254,0.8) 0%, transparent 100%)",
          }}
        >
          {/* Home Button */}
          <div
            style={{
              textAlign: "left",
              maxWidth: "1200px",
              margin: "0 auto 20px",
            }}
          >
            <button
              onClick={() => setPage && setPage("home")}
              style={{
                background: "rgba(37,99,235,0.1)",
                border: "1px solid rgba(37,99,235,0.3)",
                color: "#2563eb",
                padding: "8px 20px",
                borderRadius: "999px",
                cursor: "pointer",
                fontSize: "0.85rem",
                fontFamily: "'Poppins', sans-serif",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              ← Back to Home
            </button>
          </div>

          {/* Logo */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "16px",
              marginBottom: "24px",
              opacity: headerVisible ? 1 : 0,
              transform: headerVisible ? "translateY(0)" : "translateY(-20px)",
              transition: "all 0.8s ease",
            }}
          >
            <div
              style={{
                width: "68px",
                height: "68px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #2563eb, #7c3aed)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "2rem",
                boxShadow: "0 0 40px rgba(37,99,235,0.4)",
              }}
            >
              🎪
            </div>
            <div>
              <div
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(2rem, 7vw, 4.5rem)",
                  fontWeight: 900,
                  color: "#1e3a8a",
                  lineHeight: 1,
                }}
              >
                JHA TENT HOUSE
              </div>
              <div
                style={{
                  fontSize: "clamp(0.7rem, 2vw, 0.85rem)",
                  color: "#6b7280",
                  letterSpacing: "4px",
                  textTransform: "uppercase",
                  marginTop: "4px",
                }}
              >
                Premium Event Solutions
              </div>
            </div>
          </div>

          {/* Divider */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "14px",
              margin: "0 auto 28px",
              maxWidth: "400px",
              opacity: headerVisible ? 1 : 0,
              transition: "all 1s ease 0.3s",
            }}
          >
            <div
              style={{
                flex: 1,
                height: "1px",
                background: "linear-gradient(90deg, transparent, #2563eb)",
              }}
            />
            <span style={{ color: "#2563eb", fontSize: "1.2rem", letterSpacing: "8px" }}>
              ✦ ✦ ✦
            </span>
            <div
              style={{
                flex: 1,
                height: "1px",
                background: "linear-gradient(90deg, #2563eb, transparent)",
              }}
            />
          </div>

          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.5rem, 4vw, 2.6rem)",
              fontWeight: 700,
              color: "#1e3a8a",
              marginBottom: "10px",
              opacity: headerVisible ? 1 : 0,
              transform: headerVisible ? "translateY(0)" : "translateY(20px)",
              transition: "all 0.9s ease 0.4s",
            }}
          >
            About <span style={{ color: "#2563eb" }}>Our Company</span>
          </h1>
          <p
            style={{
              color: "#6b7280",
              fontSize: "0.95rem",
              letterSpacing: "1px",
              opacity: headerVisible ? 1 : 0,
              transition: "all 1s ease 0.5s",
            }}
          >
            Trusted event partners for over 25 years
          </p>
        </header>

        {/* ABOUT SECTION */}
        <section
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "20px 24px 80px",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "48px",
              alignItems: "center",
            }}
          >
            {/* Left Image */}
            <div style={{ position: "relative" }}>
              <div
                style={{
                  borderRadius: "24px",
                  overflow: "hidden",
                  boxShadow: "0 24px 60px rgba(37,99,235,0.15)",
                  border: "1px solid rgba(37,99,235,0.2)",
                  transition: "transform 0.5s ease, box-shadow 0.5s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.02)";
                  e.currentTarget.style.boxShadow =
                    "0 32px 80px rgba(37,99,235,0.25)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow =
                    "0 24px 60px rgba(37,99,235,0.15)";
                }}
              >
                <img
                  src={pandal1}
                  alt="Pandal and DJ Setup"
                  style={{ width: "100%", display: "block", objectFit: "cover" }}
                />
              </div>

              {/* Badge */}
              <div
                style={{
                  position: "absolute",
                  bottom: "-18px",
                  right: "-18px",
                  background: "linear-gradient(135deg, #2563eb, #7c3aed)",
                  color: "#ffffff",
                  padding: "16px 24px",
                  borderRadius: "20px",
                  boxShadow: "0 8px 30px rgba(37,99,235,0.4)",
                  textAlign: "center",
                }}
              >
                <p
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "1.6rem",
                    fontWeight: 900,
                    lineHeight: 1,
                    margin: 0,
                  }}
                >
                  25+
                </p>
                <p style={{ fontSize: "0.75rem", letterSpacing: "2px", margin: "4px 0 0", opacity: 0.9 }}>
                  YEARS
                </p>
              </div>
            </div>

            {/* Right Content */}
            <div>
              <h2
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
                  fontWeight: 700,
                  color: "#1e3a8a",
                  marginBottom: "16px",
                  lineHeight: 1.2,
                }}
              >
                About Our{" "}
                <span style={{ color: "#2563eb" }}>Tent, Pandal &amp; DJ</span>{" "}
                Services
              </h2>

              <div
                style={{
                  width: "60px",
                  height: "3px",
                  background: "linear-gradient(90deg, #2563eb, #7c3aed)",
                  borderRadius: "999px",
                  marginBottom: "24px",
                }}
              />

              <p style={{ color: "#4b5563", marginBottom: "16px", lineHeight: 1.8, fontSize: "0.97rem" }}>
                We provide complete event setup services including{" "}
                <span style={{ color: "#7c3aed", fontWeight: 600 }}>tent</span>,{" "}
                <span style={{ color: "#2563eb", fontWeight: 600 }}>pandal</span>,{" "}
                <span style={{ color: "#4f46e5", fontWeight: 600 }}>DJ</span>,{" "}
                <span style={{ color: "#1d4ed8", fontWeight: 600 }}>sound system</span>, and{" "}
                <span style={{ color: "#6d28d9", fontWeight: 600 }}>lighting</span>.
              </p>

              <p style={{ color: "#4b5563", marginBottom: "28px", lineHeight: 1.8, fontSize: "0.97rem" }}>
                Our team creates beautiful and modern setups that make every celebration
                memorable. With 25+ years of experience, we are the trusted name for
                all your event needs.
              </p>

              {/* Features Grid */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "12px",
                  marginBottom: "32px",
                }}
              >
                {[
                  "🏕️ Tent & Pandal Setup",
                  "🎧 DJ & Music System",
                  "🔊 Sound Arrangement",
                  "💡 Lighting Decoration",
                  "🎭 Wedding Stage",
                  "🎉 Party Events",
                ].map((item) => (
                  <div
                    key={item}
                    style={{
                      background:
                        "linear-gradient(145deg, rgba(37,99,235,0.08), rgba(124,58,237,0.05))",
                      border: "1px solid rgba(37,99,235,0.2)",
                      borderRadius: "12px",
                      padding: "10px 14px",
                      fontSize: "0.85rem",
                      color: "#1e3a8a",
                      fontWeight: 500,
                    }}
                  >
                    {item}
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <button
                onClick={() => setPage && setPage("enquiry")}
                style={{
                  background: "linear-gradient(135deg, #2563eb, #7c3aed)",
                  color: "#ffffff",
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 700,
                  fontSize: "1rem",
                  padding: "16px 44px",
                  borderRadius: "50px",
                  border: "none",
                  cursor: "pointer",
                  letterSpacing: "1px",
                  boxShadow: "0 6px 30px rgba(37,99,235,0.35)",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.05)";
                  e.currentTarget.style.boxShadow =
                    "0 10px 40px rgba(37,99,235,0.5)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow =
                    "0 6px 30px rgba(37,99,235,0.35)";
                }}
              >
                📋 Book Service Now
              </button>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer
          style={{
            textAlign: "center",
            padding: "28px 20px",
            borderTop: "1px solid rgba(37,99,235,0.1)",
            color: "#6b7280",
            fontSize: "0.85rem",
          }}
        >
          © 2025 <span style={{ color: "#2563eb" }}>JHA TENT HOUSE</span> —
          Premium Tent & Event Services | All Rights Reserved
        </footer>
      </div>
    </div>
  );
};

export default About;
