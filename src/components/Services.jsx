import { useState, useEffect, useRef } from "react";

const services = [
  {
    id: 1,
    icon: "⛺",
    title: "Tent & Pandal",
    subtitle: "Grand Shamiyana Setup",
    desc: "Majestic tents and beautifully decorated pandals crafted for weddings, mundan, engagement, and all auspicious occasions. Available in all sizes.",
    features: ["Wedding Shamiyana", "Reception Pandal", "VIP Tent", "Baraat Pandal"],
    color: "#2563eb",
  },
  {
    id: 2,
    icon: "🎧",
    title: "High Class Sound & DJ",
    subtitle: "Crystal Clear Audio",
    desc: "Professional-grade DJ system with powerful speakers, subwoofers, and top-quality sound setup that fills every corner with perfect music.",
    features: ["DJ System", "Woofer Bass", "Mic & Mixer", "Live Monitoring"],
    color: "#7c3aed",
  },
  {
    id: 3,
    icon: "💡",
    title: "High Class Lighting",
    subtitle: "Magical Illumination",
    desc: "Transform your venue into a wonderland with our premium LED lighting, fairy lights, chandeliers, and colorful stage lights for every mood.",
    features: ["LED Lights", "Fairy Lights", "Chandelier", "Color Wash"],
    color: "#3b82f6",
  },
  {
    id: 4,
    icon: "🎭",
    title: "Stage Setup",
    subtitle: "Grand Wedding Stage",
    desc: "Lavish, custom-decorated stages with stunning backdrops, floral decorations, and thematic setups to make your special moment picture-perfect.",
    features: ["Wedding Stage", "Floral Backdrop", "LED Backdrop", "Sofa Setup"],
    color: "#6d28d9",
  },
  {
    id: 5,
    icon: "🎺",
    title: "Arkestra Band",
    subtitle: "Traditional Live Music",
    desc: "Energetic live Arkestra band performance for Baraat and celebrations. Dhol, brass, and traditional instruments to keep the festive spirit high!",
    features: ["Baraat Band", "Dhol Wala", "Brass Band", "Traditional Songs"],
    color: "#1d4ed8",
  },
  {
    id: 6,
    icon: "🚐",
    title: "Trolly Sound DJ",
    subtitle: "Mobile DJ on Wheels",
    desc: "Our famous Trolly DJ moves with your Baraat procession bringing thumping bass and DJ music on the streets — the crowd goes wild every time!",
    features: ["Mobile Trolly", "Baraat DJ", "Heavy Bass", "LED Trolly"],
    color: "#4f46e5",
  },
  {
    id: 7,
    icon: "🌟",
    title: "Complete Event Package",
    subtitle: "All-in-One Solution",
    desc: "The ultimate event package — tent, lights, sound, stage, Arkestra, trolly DJ and more bundled together at the best price. One call does it all!",
    features: ["Best Value", "All Services", "One Team", "Stress Free"],
    color: "#2563eb",
    featured: true,
  },
];

const stats = [
  { value: "25+", label: "Years Experience", icon: "🏆" },
  { value: "1000+", label: "Events Completed", icon: "🎉" },
  { value: "100%", label: "Client Satisfaction", icon: "⭐" },
  { value: "24/7", label: "Support Available", icon: "📞" },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function StatCard({ stat, index }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      style={{
        textAlign: "center",
        padding: "28px 20px",
        background: "linear-gradient(145deg, rgba(37,99,235,0.08), rgba(124,58,237,0.05))",
        border: "1px solid rgba(37,99,235,0.2)",
        borderRadius: "16px",
        flex: "1 1 140px",
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.6s ease ${index * 0.12}s`,
      }}
    >
      <div style={{ fontSize: "2rem", marginBottom: "8px" }}>{stat.icon}</div>
      <div
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(1.8rem,4vw,2.6rem)",
          fontWeight: 900,
          color: "#2563eb",
          lineHeight: 1,
        }}
      >
        {stat.value}
      </div>
      <div
        style={{
          fontSize: "0.75rem",
          color: "#4b5563",
          textTransform: "uppercase",
          letterSpacing: "2px",
          marginTop: "8px",
        }}
      >
        {stat.label}
      </div>
    </div>
  );
}

function ServiceCard({ service, index }) {
  const [ref, inView] = useInView();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: service.featured
          ? "linear-gradient(145deg, #eff6ff, #eef2ff)"
          : "linear-gradient(145deg, #f8faff, #f0f4ff)",
        border: `1px solid ${
          hovered || service.featured ? service.color + "55" : "rgba(37,99,235,0.12)"
        }`,
        borderRadius: "20px",
        padding: "36px 28px",
        position: "relative",
        overflow: "hidden",
        cursor: "pointer",
        opacity: inView ? 1 : 0,
        transform: inView
          ? hovered ? "translateY(-10px) scale(1.01)" : "translateY(0) scale(1)"
          : "translateY(40px)",
        transition: `opacity 0.6s ease ${index * 0.08}s, transform 0.35s ease, border-color 0.3s, box-shadow 0.3s`,
        boxShadow: hovered
          ? `0 24px 60px rgba(37,99,235,0.15), 0 0 40px ${service.color}18`
          : "0 4px 20px rgba(37,99,235,0.08)",
      }}
    >
      <div
        style={{
          position: "absolute", top: 0, left: 0, right: 0, height: "3px",
          background: `linear-gradient(90deg, ${service.color}, transparent)`,
          opacity: hovered || service.featured ? 1 : 0,
          transition: "opacity 0.3s",
        }}
      />
      <div
        style={{
          position: "absolute", bottom: "-50px", right: "-50px",
          width: "160px", height: "160px", borderRadius: "50%",
          background: `radial-gradient(circle, ${service.color}12, transparent 70%)`,
          transform: hovered ? "scale(2.2)" : "scale(1)",
          transition: "transform 0.5s ease",
          pointerEvents: "none",
        }}
      />
      {service.featured && (
        <div
          style={{
            position: "absolute", top: "16px", right: "16px",
            background: "linear-gradient(135deg, #2563eb, #7c3aed)",
            color: "#ffffff", fontSize: "0.65rem", fontWeight: 700,
            letterSpacing: "1px", padding: "4px 10px",
            borderRadius: "999px", textTransform: "uppercase",
          }}
        >
          Best Value
        </div>
      )}
      <div
        style={{
          width: "68px", height: "68px", borderRadius: "16px",
          background: `linear-gradient(135deg, ${service.color}22, ${service.color}0a)`,
          border: `1px solid ${service.color}33`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "2rem", marginBottom: "20px",
          transform: hovered ? "scale(1.12) rotate(-4deg)" : "scale(1)",
          transition: "transform 0.35s ease",
        }}
      >
        {service.icon}
      </div>
      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.35rem", fontWeight: 700, color: service.featured ? service.color : "#1e3a8a", marginBottom: "4px" }}>
        {service.title}
      </div>
      <div style={{ fontSize: "0.75rem", color: service.color, textTransform: "uppercase", letterSpacing: "2px", marginBottom: "14px", opacity: 0.8 }}>
        {service.subtitle}
      </div>
      <p style={{ fontSize: "0.87rem", color: "#4b5563", lineHeight: 1.75, marginBottom: "20px" }}>
        {service.desc}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {service.features.map((f) => (
          <span
            key={f}
            style={{
              background: `${service.color}14`,
              border: `1px solid ${service.color}33`,
              color: service.color, fontSize: "0.68rem", fontWeight: 600,
              padding: "4px 12px", borderRadius: "999px",
              letterSpacing: "0.5px", textTransform: "uppercase",
            }}
          >
            {f}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function ServicesPage({ setPage }) {
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Poppins:wght@300;400;600&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
    setTimeout(() => setHeaderVisible(true), 100);
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #eff6ff 0%, #eef2ff 100%)", fontFamily: "'Poppins', sans-serif", color: "#1e3a8a", overflowX: "hidden", position: "relative" }}>

      {/* BG Pattern */}
      <div style={{ position: "fixed", inset: 0, backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 50px, rgba(37,99,235,0.025) 50px, rgba(37,99,235,0.025) 51px), repeating-linear-gradient(-45deg, transparent, transparent 50px, rgba(37,99,235,0.025) 50px, rgba(37,99,235,0.025) 51px)`, pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", top: "-200px", left: "50%", transform: "translateX(-50%)", width: "800px", height: "500px", background: "radial-gradient(ellipse, rgba(37,99,235,0.15) 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 }} />

      <div style={{ position: "relative", zIndex: 1 }}>

        {/* HEADER */}
        <header style={{ textAlign: "center", padding: "70px 24px 40px", background: "linear-gradient(180deg, rgba(219,234,254,0.8) 0%, transparent 100%)" }}>

          {/* Back Button */}
          <div style={{ textAlign: "left", maxWidth: "1200px", margin: "0 auto 20px" }}>
            <button
              onClick={() => setPage("home")}
              style={{ background: "rgba(37,99,235,0.1)", border: "1px solid rgba(37,99,235,0.3)", color: "#2563eb", padding: "8px 20px", borderRadius: "999px", cursor: "pointer", fontSize: "0.85rem", fontFamily: "'Poppins', sans-serif", display: "flex", alignItems: "center", gap: "8px" }}
            >
              ← Back to Home
            </button>
          </div>

          <div style={{ display: "inline-flex", alignItems: "center", gap: "16px", marginBottom: "24px", opacity: headerVisible ? 1 : 0, transform: headerVisible ? "translateY(0)" : "translateY(-20px)", transition: "all 0.8s ease" }}>
            <div style={{ width: "68px", height: "68px", borderRadius: "50%", background: "linear-gradient(135deg, #2563eb, #7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem", boxShadow: "0 0 40px rgba(37,99,235,0.4)" }}>
              🎪
            </div>
            <div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 7vw, 4.5rem)", fontWeight: 900, color: "#1e3a8a", lineHeight: 1 }}>
                JHA TENT HOUSE
              </div>
              <div style={{ fontSize: "clamp(0.7rem, 2vw, 0.85rem)", color: "#6b7280", letterSpacing: "4px", textTransform: "uppercase", marginTop: "4px" }}>
                Premium Event Solutions
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "14px", margin: "0 auto 28px", maxWidth: "400px", opacity: headerVisible ? 1 : 0, transition: "all 1s ease 0.3s" }}>
            <div style={{ flex: 1, height: "1px", background: "linear-gradient(90deg, transparent, #2563eb)" }} />
            <span style={{ color: "#2563eb", fontSize: "1.2rem", letterSpacing: "8px" }}>✦ ✦ ✦</span>
            <div style={{ flex: 1, height: "1px", background: "linear-gradient(90deg, #2563eb, transparent)" }} />
          </div>

          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.5rem, 4vw, 2.6rem)", fontWeight: 700, color: "#1e3a8a", marginBottom: "10px", opacity: headerVisible ? 1 : 0, transform: headerVisible ? "translateY(0)" : "translateY(20px)", transition: "all 0.9s ease 0.4s" }}>
            Our <span style={{ color: "#2563eb" }}>Premium Services</span>
          </h1>
          <p style={{ color: "#6b7280", fontSize: "0.95rem", letterSpacing: "1px", opacity: headerVisible ? 1 : 0, transition: "all 1s ease 0.5s" }}>
            Everything you need to make your event truly unforgettable
          </p>
        </header>

        {/* STATS */}
        <div style={{ maxWidth: "900px", margin: "0 auto", padding: "20px 24px 60px", display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "center" }}>
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>

        {/* SERVICES GRID */}
        <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px 80px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(310px, 1fr))", gap: "26px" }}>
            {services.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
        </section>

        {/* CTA BANNER */}
        <div style={{ maxWidth: "1152px", margin: "0 auto 60px", padding: "0 24px" }}>
          <div style={{ borderRadius: "24px", background: "linear-gradient(135deg, #1d4ed8 0%, #4f46e5 50%, #7c3aed 100%)", border: "1px solid rgba(37,99,235,0.3)", padding: "clamp(36px,6vw,60px) clamp(24px,5vw,60px)", textAlign: "center", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: "-80px", left: "-80px", width: "250px", height: "250px", borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,0.08), transparent 70%)", pointerEvents: "none" }} />
            <div style={{ position: "absolute", bottom: "-80px", right: "-80px", width: "250px", height: "250px", borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,0.08), transparent 70%)", pointerEvents: "none" }} />

            <div style={{ fontSize: "1rem", color: "rgba(255,255,255,0.5)", letterSpacing: "16px", marginBottom: "20px" }}>✦ ✦ ✦</div>

            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.6rem, 4vw, 2.8rem)", color: "#ffffff", marginBottom: "16px" }}>
              Book Your Dream Event Today!
            </h2>

            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "1rem", maxWidth: "600px", margin: "0 auto 32px", lineHeight: 1.8 }}>
              From intimate family functions to grand royal weddings — JHA TENT HOUSE delivers everything with style, precision, and 25+ years of trust. Call us for a free quote!
            </p>

            <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>

              <a
                href="tel:+7739170018"
                style={{
                  display: "inline-block",
                  background: "linear-gradient(135deg, #ffffff, #e0e7ff)",
                  color: "#1d4ed8",
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 700,
                  fontSize: "1rem",
                  padding: "16px 44px",
                  borderRadius: "50px",
                  textDecoration: "none",
                  letterSpacing: "1px",
                  boxShadow: "0 6px 30px rgba(37,99,235,0.35)",
                }}
              >
                📞 Call Now for Booking
              </a>

              <button
                onClick={() => setPage("enquiry")}
                style={{ display: "inline-block", background: "transparent", border: "2px solid #ffffff", color: "#ffffff", fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "1rem", padding: "16px 44px", borderRadius: "50px", cursor: "pointer", letterSpacing: "1px", transition: "all 0.2s" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
              >
                📋 Send Enquiry
              </button>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <footer style={{ textAlign: "center", padding: "28px 20px", borderTop: "1px solid rgba(37,99,235,0.1)", color: "#6b7280", fontSize: "0.85rem" }}>
          © 2025 <span style={{ color: "#2563eb" }}>JHA TENT HOUSE</span> — Premium Tent & Event Services | All Rights Reserved
        </footer>

      </div>
    </div>
  );
}
