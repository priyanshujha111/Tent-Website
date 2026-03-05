import React, { useState, useEffect, useRef } from "react";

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

const contactInfo = [
  {
    icon: "📞",
    title: "Call Us",
    subtitle: "Available 24/7",
    value: "+91 77391 70018",
    value2: "+91 7079449604",
    color: "#2563eb",
    action: "tel:+917739170018",
    actionLabel: "Call Now",
  },
  {
    icon: "💬",
    title: "WhatsApp",
    subtitle: "Quick Response",
    value: "+91 7079449604",
    value2: "Message us anytime",
    color: "#16a34a",
    action: "https://wa.me/917079449604?text=Hello%20JHA%20TENT%20HOUSE%2C%20I%20want%20to%20book%20your%20services.",
    actionLabel: "Chat on WhatsApp",
  },
  {
    icon: "📧",
    title: "Email Us",
    subtitle: "We reply within 24hrs",
    value: "jhatent@gmail.com",
    value2: "bookings@jhatent.in",
    color: "#7c3aed",
    action: "mailto:jhatent@gmail.com",
    actionLabel: "Send Email",
  },
  {
    icon: "📍",
    title: "Our Location",
    subtitle: "Visit Us Anytime",
    value: " Singhwara, Darbhanga",
    value2: "Bihar - 847123, India",
    color: "#4f46e5",
    action: "https://maps.google.com/?q=Darbhanga,Bihar",
    actionLabel: "Get Directions",
  },
  {
    icon: "🕐",
    title: "Working Hours",
    subtitle: "We're always here",
    value: "Mon – Sun: 6AM – 10PM",
    value2: "Emergency: 24/7",
    color: "#1d4ed8",
    action: null,
    actionLabel: null,
  },
  {
    icon: "🌐",
    title: "Social Media",
    subtitle: "Follow & Connect",
    value: "Facebook: JHA Tent House",
    value2: "Instagram: @jhatent",
    color: "#6d28d9",
    action: "https://facebook.com",
    actionLabel: "Follow Us",
  },
];

function ContactCard({ info, index }) {
  const [ref, inView] = useInView();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "linear-gradient(145deg, #f8faff, #f0f4ff)",
        border: `1px solid ${hovered ? info.color + "55" : "rgba(37,99,235,0.12)"}`,
        borderRadius: "20px",
        padding: "32px 24px",
        position: "relative",
        overflow: "hidden",
        opacity: inView ? 1 : 0,
        transform: inView
          ? hovered ? "translateY(-8px) scale(1.01)" : "translateY(0)"
          : "translateY(40px)",
        transition: `opacity 0.6s ease ${index * 0.08}s, transform 0.35s ease, border-color 0.3s, box-shadow 0.3s`,
        boxShadow: hovered
          ? `0 24px 60px rgba(37,99,235,0.15), 0 0 40px ${info.color}18`
          : "0 4px 20px rgba(37,99,235,0.08)",
      }}
    >
      {/* Top accent bar */}
      <div
        style={{
          position: "absolute", top: 0, left: 0, right: 0, height: "3px",
          background: `linear-gradient(90deg, ${info.color}, transparent)`,
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.3s",
        }}
      />
      {/* BG glow */}
      <div
        style={{
          position: "absolute", bottom: "-50px", right: "-50px",
          width: "160px", height: "160px", borderRadius: "50%",
          background: `radial-gradient(circle, ${info.color}12, transparent 70%)`,
          transform: hovered ? "scale(2.2)" : "scale(1)",
          transition: "transform 0.5s ease",
          pointerEvents: "none",
        }}
      />

      {/* Icon */}
      <div
        style={{
          width: "64px", height: "64px", borderRadius: "16px",
          background: `linear-gradient(135deg, ${info.color}22, ${info.color}0a)`,
          border: `1px solid ${info.color}33`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "1.8rem", marginBottom: "16px",
          transform: hovered ? "scale(1.12) rotate(-4deg)" : "scale(1)",
          transition: "transform 0.35s ease",
        }}
      >
        {info.icon}
      </div>

      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", fontWeight: 700, color: "#1e3a8a", marginBottom: "2px" }}>
        {info.title}
      </div>
      <div style={{ fontSize: "0.7rem", color: info.color, textTransform: "uppercase", letterSpacing: "2px", marginBottom: "14px", opacity: 0.8 }}>
        {info.subtitle}
      </div>

      <p style={{ fontSize: "0.9rem", color: "#1e3a8a", fontWeight: 600, marginBottom: "4px" }}>{info.value}</p>
      <p style={{ fontSize: "0.82rem", color: "#6b7280", marginBottom: "20px" }}>{info.value2}</p>

      {info.action && (
        <a
          href={info.action}
          target={info.action.startsWith("http") ? "_blank" : "_self"}
          rel="noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            background: `${info.color}14`,
            border: `1px solid ${info.color}33`,
            color: info.color,
            fontSize: "0.75rem",
            fontWeight: 700,
            padding: "8px 18px",
            borderRadius: "999px",
            textDecoration: "none",
            letterSpacing: "0.5px",
            textTransform: "uppercase",
            transition: "background 0.2s, transform 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = `${info.color}28`;
            e.currentTarget.style.transform = "scale(1.05)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = `${info.color}14`;
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          {info.actionLabel} →
        </a>
      )}
    </div>
  );
}

export default function Contact({ setPage }) {
  const [headerVisible, setHeaderVisible] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", event: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [formRef, formInView] = useInView(0.1);

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Poppins:wght@300;400;600&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
    setTimeout(() => setHeaderVisible(true), 100);
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyle = {
    width: "100%",
    padding: "14px 18px",
    borderRadius: "12px",
    border: "1px solid rgba(37,99,235,0.25)",
    background: "rgba(37,99,235,0.04)",
    fontFamily: "'Poppins', sans-serif",
    fontSize: "0.9rem",
    color: "#1e3a8a",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s, box-shadow 0.2s",
  };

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
      <div style={{ position: "fixed", inset: 0, backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 50px, rgba(37,99,235,0.025) 50px, rgba(37,99,235,0.025) 51px), repeating-linear-gradient(-45deg, transparent, transparent 50px, rgba(37,99,235,0.025) 50px, rgba(37,99,235,0.025) 51px)`, pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", top: "-200px", left: "50%", transform: "translateX(-50%)", width: "800px", height: "500px", background: "radial-gradient(ellipse, rgba(37,99,235,0.15) 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 }} />

      <div style={{ position: "relative", zIndex: 1 }}>

        {/* HEADER */}
        <header style={{ textAlign: "center", padding: "70px 24px 40px", background: "linear-gradient(180deg, rgba(219,234,254,0.8) 0%, transparent 100%)" }}>

          {/* Back Button */}
          <div style={{ textAlign: "left", maxWidth: "1200px", margin: "0 auto 20px" }}>
            <button
              onClick={() => setPage && setPage("home")}
              style={{ background: "rgba(37,99,235,0.1)", border: "1px solid rgba(37,99,235,0.3)", color: "#2563eb", padding: "8px 20px", borderRadius: "999px", cursor: "pointer", fontSize: "0.85rem", fontFamily: "'Poppins', sans-serif", display: "inline-flex", alignItems: "center", gap: "8px" }}
            >
              ← Back to Home
            </button>
          </div>

          {/* Logo */}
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

          {/* Divider */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "14px", margin: "0 auto 28px", maxWidth: "400px", opacity: headerVisible ? 1 : 0, transition: "all 1s ease 0.3s" }}>
            <div style={{ flex: 1, height: "1px", background: "linear-gradient(90deg, transparent, #2563eb)" }} />
            <span style={{ color: "#2563eb", fontSize: "1.2rem", letterSpacing: "8px" }}>✦ ✦ ✦</span>
            <div style={{ flex: 1, height: "1px", background: "linear-gradient(90deg, #2563eb, transparent)" }} />
          </div>

          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.5rem, 4vw, 2.6rem)", fontWeight: 700, color: "#1e3a8a", marginBottom: "10px", opacity: headerVisible ? 1 : 0, transform: headerVisible ? "translateY(0)" : "translateY(20px)", transition: "all 0.9s ease 0.4s" }}>
            Get In <span style={{ color: "#2563eb" }}>Touch With Us</span>
          </h1>
          <p style={{ color: "#6b7280", fontSize: "0.95rem", letterSpacing: "1px", opacity: headerVisible ? 1 : 0, transition: "all 1s ease 0.5s" }}>
            We'd love to make your event unforgettable — reach out today!
          </p>
        </header>

        {/* CONTACT CARDS GRID */}
        <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px 60px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: "24px" }}>
            {contactInfo.map((info, i) => (
              <ContactCard key={info.title} info={info} index={i} />
            ))}
          </div>
        </section>

        {/* WHATSAPP QUICK BANNER */}
        <div style={{ maxWidth: "1152px", margin: "0 auto 60px", padding: "0 24px" }}>
          <div
            style={{
              borderRadius: "20px",
              background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)",
              border: "1px solid rgba(22,163,74,0.4)",
              padding: "32px 40px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "20px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div style={{ position: "absolute", top: "-60px", right: "-60px", width: "200px", height: "200px", borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,0.08), transparent 70%)", pointerEvents: "none" }} />
            <div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.3rem, 3vw, 1.9rem)", color: "#ffffff", fontWeight: 700, marginBottom: "6px" }}>
                💬 Chat on WhatsApp Instantly
              </div>
              <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "0.92rem", margin: 0 }}>
                Send us a quick message — we respond within minutes!
              </p>
            </div>
            <a
              href="https://wa.me/917079449604?text=Hello%20JHA%20TENT%20HOUSE%2C%20I%20want%20to%20enquire%20about%20your%20event%20services."
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                background: "#ffffff",
                color: "#16a34a",
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 700,
                fontSize: "1rem",
                padding: "14px 36px",
                borderRadius: "50px",
                textDecoration: "none",
                letterSpacing: "0.5px",
                boxShadow: "0 6px 30px rgba(0,0,0,0.15)",
                flexShrink: 0,
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.05)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="#16a34a">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp Us Now
            </a>
          </div>
        </div>

        {/* ENQUIRY FORM */}
        <section style={{ maxWidth: "800px", margin: "0 auto", padding: "0 24px 80px" }}>
          <div
            ref={formRef}
            style={{
              background: "linear-gradient(145deg, #f8faff, #f0f4ff)",
              border: "1px solid rgba(37,99,235,0.15)",
              borderRadius: "24px",
              padding: "clamp(32px,6vw,56px)",
              boxShadow: "0 8px 40px rgba(37,99,235,0.1)",
              opacity: formInView ? 1 : 0,
              transform: formInView ? "translateY(0)" : "translateY(40px)",
              transition: "all 0.7s ease",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Top accent */}
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "4px", background: "linear-gradient(90deg, #2563eb, #7c3aed)" }} />

            <div style={{ textAlign: "center", marginBottom: "36px" }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.5rem, 3vw, 2.2rem)", fontWeight: 700, color: "#1e3a8a", marginBottom: "8px" }}>
                📋 Send Us an <span style={{ color: "#2563eb" }}>Enquiry</span>
              </div>
              <p style={{ color: "#6b7280", fontSize: "0.88rem" }}>Fill in the details and we'll get back to you within a few hours</p>
            </div>

            {submitted ? (
              <div style={{ textAlign: "center", padding: "40px 20px" }}>
                <div style={{ fontSize: "4rem", marginBottom: "16px" }}>🎉</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.6rem", color: "#2563eb", marginBottom: "10px" }}>Thank You!</div>
                <p style={{ color: "#4b5563", fontSize: "0.95rem" }}>We've received your enquiry and will contact you shortly. Get ready for an amazing event!</p>
                <button
                  onClick={() => setSubmitted(false)}
                  style={{ marginTop: "20px", background: "linear-gradient(135deg, #2563eb, #7c3aed)", color: "#fff", border: "none", padding: "12px 32px", borderRadius: "50px", cursor: "pointer", fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "0.9rem" }}
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "18px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "#1e3a8a", marginBottom: "8px", letterSpacing: "1px", textTransform: "uppercase" }}>Your Name *</label>
                    <input
                      name="name"
                      required
                      placeholder="e.g. Ramesh Kumar"
                      value={form.name}
                      onChange={handleChange}
                      style={inputStyle}
                      onFocus={(e) => { e.target.style.borderColor = "#2563eb"; e.target.style.boxShadow = "0 0 0 3px rgba(37,99,235,0.1)"; }}
                      onBlur={(e) => { e.target.style.borderColor = "rgba(37,99,235,0.25)"; e.target.style.boxShadow = "none"; }}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "#1e3a8a", marginBottom: "8px", letterSpacing: "1px", textTransform: "uppercase" }}>Phone Number *</label>
                    <input
                      name="phone"
                      required
                      placeholder="+91 XXXXX XXXXX"
                      value={form.phone}
                      onChange={handleChange}
                      style={inputStyle}
                      onFocus={(e) => { e.target.style.borderColor = "#2563eb"; e.target.style.boxShadow = "0 0 0 3px rgba(37,99,235,0.1)"; }}
                      onBlur={(e) => { e.target.style.borderColor = "rgba(37,99,235,0.25)"; e.target.style.boxShadow = "none"; }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "#1e3a8a", marginBottom: "8px", letterSpacing: "1px", textTransform: "uppercase" }}>Email Address</label>
                  <input
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                    style={inputStyle}
                    onFocus={(e) => { e.target.style.borderColor = "#2563eb"; e.target.style.boxShadow = "0 0 0 3px rgba(37,99,235,0.1)"; }}
                    onBlur={(e) => { e.target.style.borderColor = "rgba(37,99,235,0.25)"; e.target.style.boxShadow = "none"; }}
                  />
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "#1e3a8a", marginBottom: "8px", letterSpacing: "1px", textTransform: "uppercase" }}>Event Type *</label>
                  <select
                    name="event"
                    required
                    value={form.event}
                    onChange={handleChange}
                    style={{ ...inputStyle, cursor: "pointer" }}
                    onFocus={(e) => { e.target.style.borderColor = "#2563eb"; e.target.style.boxShadow = "0 0 0 3px rgba(37,99,235,0.1)"; }}
                    onBlur={(e) => { e.target.style.borderColor = "rgba(37,99,235,0.25)"; e.target.style.boxShadow = "none"; }}
                  >
                    <option value="">-- Select Event Type --</option>
                    <option value="wedding">💍 Wedding / Shaadi</option>
                    <option value="engagement">💐 Engagement / Sagai</option>
                    <option value="birthday">🎂 Birthday Party</option>
                    <option value="mundan">✂️ Mundan Ceremony</option>
                    <option value="baraat">🎺 Baraat</option>
                    <option value="reception">🎉 Reception</option>
                    <option value="other">📋 Other</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "#1e3a8a", marginBottom: "8px", letterSpacing: "1px", textTransform: "uppercase" }}>Your Message</label>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Tell us about your event — date, location, services needed, number of guests..."
                    value={form.message}
                    onChange={handleChange}
                    style={{ ...inputStyle, resize: "vertical", lineHeight: 1.7 }}
                    onFocus={(e) => { e.target.style.borderColor = "#2563eb"; e.target.style.boxShadow = "0 0 0 3px rgba(37,99,235,0.1)"; }}
                    onBlur={(e) => { e.target.style.borderColor = "rgba(37,99,235,0.25)"; e.target.style.boxShadow = "none"; }}
                  />
                </div>

                <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
                  <button
                    type="submit"
                    style={{
                      flex: 1,
                      minWidth: "200px",
                      background: "linear-gradient(135deg, #2563eb, #7c3aed)",
                      color: "#ffffff",
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 700,
                      fontSize: "1rem",
                      padding: "16px 32px",
                      borderRadius: "50px",
                      border: "none",
                      cursor: "pointer",
                      letterSpacing: "1px",
                      boxShadow: "0 6px 30px rgba(37,99,235,0.35)",
                      transition: "transform 0.2s, box-shadow 0.2s",
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.03)"; e.currentTarget.style.boxShadow = "0 10px 40px rgba(37,99,235,0.5)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 6px 30px rgba(37,99,235,0.35)"; }}
                  >
                    📤 Submit Enquiry
                  </button>

                  <a
                    href="https://wa.me/917079449604?text=Hello%20JHA%20TENT%20HOUSE%2C%20I%20want%20to%20book%20your%20services."
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      flex: 1,
                      minWidth: "200px",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px",
                      background: "#16a34a",
                      color: "#ffffff",
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 700,
                      fontSize: "1rem",
                      padding: "16px 32px",
                      borderRadius: "50px",
                      textDecoration: "none",
                      letterSpacing: "1px",
                      boxShadow: "0 6px 30px rgba(22,163,74,0.35)",
                      transition: "transform 0.2s",
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.03)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; }}
                  >
                    💬 WhatsApp Instead
                  </a>
                </div>
              </form>
            )}
          </div>
        </section>

        {/* MAP SECTION */}
        <div style={{ maxWidth: "1152px", margin: "0 auto 60px", padding: "0 24px" }}>
          <div style={{ borderRadius: "24px", overflow: "hidden", border: "1px solid rgba(37,99,235,0.2)", boxShadow: "0 8px 40px rgba(37,99,235,0.1)" }}>
            <div style={{ background: "linear-gradient(145deg, #f8faff, #f0f4ff)", padding: "20px 28px", borderBottom: "1px solid rgba(37,99,235,0.1)", display: "flex", alignItems: "center", gap: "12px" }}>
              <span style={{ fontSize: "1.4rem" }}>📍</span>
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", fontWeight: 700, color: "#1e3a8a" }}>Find Us Here</div>
                <div style={{ fontSize: "0.8rem", color: "#6b7280" }}> Singhwara, Darbhanga Bihar - 843302</div>
              </div>
              <a
                href="https://maps.google.com/?q=Darbhanga,Bihar"
                target="_blank"
                rel="noreferrer"
                style={{ marginLeft: "auto", background: "linear-gradient(135deg, #2563eb, #7c3aed)", color: "#fff", padding: "8px 20px", borderRadius: "999px", textDecoration: "none", fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.5px" }}
              >
                Open in Maps →
              </a>
            </div>
            <iframe
              title="JHA Tent House Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57538.51883512235!2d85.4685!3d26.5921!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ec773f27e2b21f%3A0x9a8a1234abcd5678!2sDarbhanga%2C%20Bihar!5e0!3m2!1sen!2sin!4v1700000000000"
              width="100%"
              height="340"
              style={{ border: 0, display: "block" }}
              allowFullScreen=""
              loading="lazy"
            />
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
