// SkillCraft Technology — Responsive Landing Page (React)
// Task 01: Interactive nav that changes on scroll + hover
// Run with: Vite + React, or paste into StackBlitz / CodeSandbox

import { useState, useEffect, useRef } from "react";

/* ─── Inline styles as a JS object map ───────────────────── */
const CSS = {
  "@import":
    "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;900&family=Space+Grotesk:wght@400;600;700&display=swap",
};

/* ─── Theme tokens ────────────────────────────────────────── */
const T = {
  navy:    "#0d0f2b",
  deep:    "#111435",
  mid:     "#1a1f52",
  accent:  "#00c8ff",
  accent2: "#7b5ea7",
  white:   "#f0f4ff",
  muted:   "#8892b0",
};

/* ─── Small reusable styled helpers ──────────────────────── */
const grad = `linear-gradient(135deg, ${T.accent}, ${T.accent2})`;

const BtnPrimary = ({ href, onClick, children, style = {} }) => {
  const [hovered, setHovered] = useState(false);
  const base = {
    display: "inline-block",
    padding: "0.85rem 2.2rem",
    background: grad,
    color: T.navy,
    fontWeight: 700,
    fontSize: "0.95rem",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    textDecoration: "none",
    transition: "transform 0.2s, box-shadow 0.2s",
    transform: hovered ? "translateY(-2px)" : "none",
    boxShadow: hovered ? `0 8px 28px rgba(0,200,255,0.35)` : "none",
    ...style,
  };
  if (href)
    return (
      <a href={href} style={base} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
        {children}
      </a>
    );
  return (
    <button style={base} onClick={onClick} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      {children}
    </button>
  );
};

const BtnSecondary = ({ href, children }) => {
  const [h, setH] = useState(false);
  return (
    <a
      href={href}
      style={{
        display: "inline-block",
        padding: "0.85rem 2.2rem",
        background: h ? "rgba(0,200,255,0.06)" : "transparent",
        color: T.white,
        fontWeight: 600,
        fontSize: "0.95rem",
        border: `1.5px solid ${h ? T.accent : "rgba(255,255,255,0.25)"}`,
        borderRadius: 8,
        cursor: "pointer",
        textDecoration: "none",
        transition: "border-color 0.2s, background 0.2s",
      }}
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
    >
      {children}
    </a>
  );
};

/* ─── Reveal hook ────────────────────────────────────────── */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

const Reveal = ({ children, style = {} }) => {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: "opacity 0.7s ease, transform 0.7s ease",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/* ─── NAV COMPONENT ──────────────────────────────────────── */
function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [
    { label: "Home",      href: "#hero" },
    { label: "About",     href: "#about" },
    { label: "Services",  href: "#features" },
    { label: "Portfolio", href: "#portfolio" },
  ];

  const navStyle = {
    position: "fixed",
    top: 0, left: 0, right: 0,
    height: 72,
    zIndex: 1000,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 5%",
    background: scrolled ? "rgba(13,15,43,0.92)" : "transparent",
    backdropFilter: scrolled ? "blur(14px)" : "none",
    boxShadow: scrolled ? "0 2px 24px rgba(0,200,255,0.08)" : "none",
    borderBottom: scrolled ? "1px solid rgba(0,200,255,0.12)" : "none",
    transition: "background 0.4s, box-shadow 0.4s, border-bottom 0.4s",
  };

  const linkStyle = (href, isActive) => ({
    textDecoration: "none",
    fontSize: "0.9rem",
    fontWeight: 600,
    color: isActive || hoveredLink === href ? T.white : T.muted,
    letterSpacing: "0.04em",
    paddingBottom: 4,
    position: "relative",
    transition: "color 0.25s",
    borderBottom: isActive || hoveredLink === href
      ? `2px solid ${T.accent}`
      : "2px solid transparent",
  });

  return (
    <>
      <nav style={navStyle}>
        {/* Logo */}
        <a href="#hero" style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "1.4rem", fontWeight: 700, color: T.accent, textDecoration: "none", letterSpacing: "0.05em" }}>
          Skill<span style={{ color: T.white }}>Craft</span>
        </a>

        {/* Desktop links */}
        <ul style={{ display: "flex", gap: "2.4rem", listStyle: "none", margin: 0, padding: 0 }}>
          {links.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                style={linkStyle(href, activeSection === href.slice(1))}
                onMouseEnter={() => setHoveredLink(href)}
                onMouseLeave={() => setHoveredLink(null)}
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <ContactBtn />
          </li>
        </ul>

        {/* Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{ display: "none", flexDirection: "column", gap: 5, cursor: "pointer", background: "none", border: "none", padding: 6 }}
          aria-label="Toggle menu"
        >
          {[0,1,2].map(i => (
            <span key={i} style={{ display: "block", width: 26, height: 2, background: T.white, borderRadius: 2 }} />
          ))}
        </button>
      </nav>

      {/* Mobile overlay — simplified */}
      {mobileOpen && (
        <div style={{
          position: "fixed", top: 72, left: 0, right: 0,
          background: "rgba(13,15,43,0.97)", backdropFilter: "blur(16px)",
          padding: "2rem 5%", zIndex: 999,
          borderBottom: "1px solid rgba(0,200,255,0.12)",
          display: "flex", flexDirection: "column", gap: "1.6rem"
        }}>
          {[...links, { label: "Contact", href: "#contact" }].map(({ label, href }) => (
            <a key={href} href={href} onClick={() => setMobileOpen(false)}
              style={{ textDecoration: "none", color: T.muted, fontSize: "1.1rem", fontWeight: 600 }}>
              {label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}

function ContactBtn() {
  const [h, setH] = useState(false);
  return (
    <a href="#contact"
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{
        padding: "0.5rem 1.4rem",
        border: `1.5px solid ${T.accent}`,
        borderRadius: 6,
        color: h ? T.navy : T.accent,
        background: h ? T.accent : "transparent",
        fontWeight: 600, fontSize: "0.9rem",
        textDecoration: "none",
        transition: "background 0.25s, color 0.25s",
        display: "inline-block",
      }}>
      Contact
    </a>
  );
}

/* ─── SECTION COMPONENTS ─────────────────────────────────── */
function Hero() {
  return (
    <section id="hero" style={{
      minHeight: "100vh",
      display: "flex", alignItems: "center", justifyContent: "center",
      position: "relative", overflow: "hidden",
      padding: "calc(72px + 3rem) 5% 4rem",
      textAlign: "center",
      background: T.navy,
    }}>
      {/* Grid bg */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(rgba(0,200,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(0,200,255,0.04) 1px,transparent 1px)",
        backgroundSize: "60px 60px",
      }} />
      {/* Glow */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 80% 60% at 50% 40%,rgba(0,200,255,0.10) 0%,transparent 70%),radial-gradient(ellipse 50% 50% at 80% 80%,rgba(123,94,167,0.15) 0%,transparent 60%)",
      }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 780 }}>
        <span style={{
          display: "inline-block",
          background: "rgba(0,200,255,0.1)",
          border: "1px solid rgba(0,200,255,0.3)",
          color: T.accent, fontSize: "0.78rem", fontWeight: 700,
          letterSpacing: "0.12em", padding: "0.35rem 1rem",
          borderRadius: 100, marginBottom: "1.8rem", textTransform: "uppercase",
        }}>
          SkillCraft Technology
        </span>

        <h1 style={{
          fontFamily: "'Space Grotesk',sans-serif",
          fontSize: "clamp(2.4rem,6vw,5rem)", fontWeight: 700,
          lineHeight: 1.1, marginBottom: "1.4rem", color: T.white,
        }}>
          Build Skills.<br />
          <span style={{ background: grad, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Craft the Future.
          </span>
        </h1>

        <p style={{ color: T.muted, fontSize: "clamp(1rem,2vw,1.2rem)", lineHeight: 1.7, maxWidth: 560, margin: "0 auto 2.8rem" }}>
          A responsive landing page experience designed for learners who want real-world projects, hands-on tasks, and a portfolio that speaks for itself.
        </p>

        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <BtnPrimary href="#features">Explore Services</BtnPrimary>
          <BtnSecondary href="#portfolio">View Portfolio</BtnSecondary>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" style={{ padding: "6rem 5%", background: T.deep }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center", maxWidth: 1100, margin: "0 auto" }}>
        {/* Visual card */}
        <div style={{ position: "relative", height: 360 }}>
          <div style={{
            position: "absolute", inset: 0, borderRadius: 16,
            background: `linear-gradient(135deg, ${T.mid}, rgba(123,94,167,0.3))`,
            border: "1px solid rgba(0,200,255,0.15)",
            display: "flex", flexDirection: "column", justifyContent: "flex-end",
            padding: "1.8rem",
          }}>
            <p style={{ color: T.accent, fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "0.5rem" }}>Since 2020</p>
            <h3 style={{ fontSize: "1.4rem", fontWeight: 700, color: T.white }}>Empowering developers<br />one task at a time.</h3>
          </div>
          <div style={{
            position: "absolute", bottom: "-1rem", right: "-1.5rem",
            background: T.navy, border: "1px solid rgba(0,200,255,0.2)",
            padding: "1.2rem 1.6rem", borderRadius: 12, textAlign: "center",
          }}>
            <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "2rem", fontWeight: 700, color: T.accent }}>12K+</div>
            <div style={{ color: T.muted, fontSize: "0.8rem" }}>Students Trained</div>
          </div>
        </div>

        {/* Text */}
        <Reveal>
          <p style={{ color: T.accent, fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1rem" }}>About Us</p>
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 700, color: T.white, marginBottom: "1.2rem" }}>Real Tasks.<br />Real Growth.</h2>
          <p style={{ color: T.muted, fontSize: "1.05rem", lineHeight: 1.7, maxWidth: 560 }}>
            SkillCraft Technology bridges the gap between classroom theory and industry demands. Each task is carefully designed to build production-level intuition — starting with Task 01: a responsive, interactive navigation experience.
          </p>
          <BtnPrimary href="#features" style={{ marginTop: "2rem" }}>Our Services →</BtnPrimary>
        </Reveal>
      </div>
    </section>
  );
}

const FEATURES = [
  { icon: "🎯", title: "Task-Based Learning", desc: "Hands-on tasks that simulate real client briefs, pushing you to solve actual engineering challenges." },
  { icon: "⚡", title: "Interactive UI Design", desc: "Build responsive, animated interfaces with scroll effects, hover states, and mobile-first layouts." },
  { icon: "🛡️", title: "Mentorship Network", desc: "Get guidance from senior engineers who have shipped production products at top tech companies." },
  { icon: "📊", title: "Portfolio Review", desc: "Every completed task becomes a portfolio piece. We review and help you present it professionally." },
  { icon: "🌐", title: "Full-Stack Tracks", desc: "Choose from frontend, backend, or full-stack learning paths with structured weekly milestones." },
  { icon: "🤝", title: "Community Projects", desc: "Collaborate with peers on open-source projects and build real teamwork experience." },
];

function FeatureCard({ icon, title, desc }) {
  const [h, setH] = useState(false);
  return (
    <div
      style={{
        background: T.deep,
        border: `1px solid ${h ? "rgba(0,200,255,0.35)" : "rgba(255,255,255,0.06)"}`,
        borderRadius: 14, padding: "2rem",
        transform: h ? "translateY(-4px)" : "none",
        boxShadow: h ? "0 12px 40px rgba(0,200,255,0.08)" : "none",
        transition: "border-color 0.3s, transform 0.3s, box-shadow 0.3s",
        cursor: "default",
      }}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
    >
      <div style={{ width: 48, height: 48, borderRadius: 12, background: "rgba(0,200,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.4rem", marginBottom: "1.2rem" }}>{icon}</div>
      <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: T.white, marginBottom: "0.6rem" }}>{title}</h3>
      <p style={{ color: T.muted, fontSize: "0.92rem", lineHeight: 1.6 }}>{desc}</p>
    </div>
  );
}

function Features() {
  return (
    <section id="features" style={{ padding: "6rem 5%", background: T.navy }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <Reveal><p style={{ color: T.accent, fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1rem" }}>What We Offer</p></Reveal>
        <Reveal><h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 700, color: T.white, marginBottom: "1.2rem" }}>Services Built for Builders</h2></Reveal>
        <Reveal><p style={{ color: T.muted, fontSize: "1.05rem", lineHeight: 1.7, maxWidth: 560 }}>From frontend to full-stack — our task-based curriculum covers the essentials.</p></Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "1.6rem", marginTop: "3rem" }}>
          {FEATURES.map((f, i) => (
            <Reveal key={i}><FeatureCard {...f} /></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const PORTFOLIO_ITEMS = [
  { emoji: "🌐", bg: "linear-gradient(135deg,#0d3b6e,#00c8ff22)", title: "Task 01 – Responsive Landing Page", desc: "Interactive nav, scroll effects, mobile-first design" },
  { emoji: "🧮", bg: "linear-gradient(135deg,#3b0d4a,#7b5ea722)", title: "Task 02 – Stopwatch Web App", desc: "Pure JavaScript timer with lap tracking and export" },
  { emoji: "🌦️", bg: "linear-gradient(135deg,#0d3b2a,#00ff9022)", title: "Task 03 – Weather Application", desc: "Real-time API integration with geolocation support" },
];

function PortfolioCard({ emoji, bg, title, desc }) {
  const [h, setH] = useState(false);
  return (
    <div
      style={{ borderRadius: 14, overflow: "hidden", border: "1px solid rgba(255,255,255,0.06)", background: T.mid, transition: "transform 0.3s, box-shadow 0.3s", transform: h ? "translateY(-4px)" : "none", boxShadow: h ? "0 16px 48px rgba(0,0,0,0.4)" : "none" }}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
    >
      <div style={{ height: 200, background: bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "3rem", position: "relative" }}>
        {emoji}
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", opacity: h ? 1 : 0, transition: "opacity 0.3s" }}>
          <a href="#" style={{ color: T.white, fontWeight: 700, fontSize: "0.9rem", border: `1.5px solid ${T.accent}`, padding: "0.5rem 1.2rem", borderRadius: 6, textDecoration: "none" }}>View Project</a>
        </div>
      </div>
      <div style={{ padding: "1.4rem" }}>
        <h3 style={{ fontSize: "1rem", fontWeight: 700, color: T.white, marginBottom: "0.4rem" }}>{title}</h3>
        <p style={{ color: T.muted, fontSize: "0.85rem" }}>{desc}</p>
      </div>
    </div>
  );
}

function Portfolio() {
  return (
    <section id="portfolio" style={{ padding: "6rem 5%", background: T.deep }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <Reveal><p style={{ color: T.accent, fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1rem" }}>Our Work</p></Reveal>
        <Reveal><h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 700, color: T.white, marginBottom: "1.2rem" }}>Student Showcase</h2></Reveal>
        <Reveal><p style={{ color: T.muted, fontSize: "1.05rem", lineHeight: 1.7, maxWidth: 560 }}>Projects built by SkillCraft learners during their internship tasks.</p></Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "1.6rem", marginTop: "3rem" }}>
          {PORTFOLIO_ITEMS.map((item, i) => (
            <Reveal key={i}><PortfolioCard {...item} /></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sent
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    setStatus("sent");
    setTimeout(() => { setStatus("idle"); setForm({ name: "", email: "", subject: "", message: "" }); }, 3000);
  };

  const inputStyle = focused => ({
    background: T.deep, border: `1px solid ${focused ? T.accent : "rgba(255,255,255,0.1)"}`,
    borderRadius: 8, padding: "0.8rem 1rem", color: T.white,
    fontFamily: "'Inter',sans-serif", fontSize: "0.95rem",
    outline: "none", width: "100%", boxSizing: "border-box",
    boxShadow: focused ? "0 0 0 3px rgba(0,200,255,0.1)" : "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
  });

  const [focused, setFocused] = useState({});

  return (
    <section id="contact" style={{ padding: "6rem 5%", background: T.navy }}>
      <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
        <Reveal><p style={{ color: T.accent, fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1rem" }}>Get In Touch</p></Reveal>
        <Reveal><h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 700, color: T.white, marginBottom: "1.2rem" }}>Start Your Journey</h2></Reveal>
        <Reveal><p style={{ color: T.muted, fontSize: "1.05rem", lineHeight: 1.7, marginBottom: "2.5rem" }}>Ready to build your portfolio? Drop a message and we'll get you started.</p></Reveal>

        <Reveal>
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem", textAlign: "left" }}>
            {/* Row: name + email */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              {[["name","Full Name","Aman Kumar"],["email","Email Address","aman@example.com"]].map(([name, label, ph]) => (
                <div key={name} style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                  <label style={{ fontSize: "0.82rem", fontWeight: 600, color: T.muted }}>{label}</label>
                  <input
                    type={name === "email" ? "email" : "text"} name={name}
                    value={form[name]} onChange={handleChange}
                    placeholder={ph} required={name !== "subject"}
                    style={inputStyle(focused[name])}
                    onFocus={() => setFocused(f => ({...f,[name]:true}))}
                    onBlur={() => setFocused(f => ({...f,[name]:false}))}
                  />
                </div>
              ))}
            </div>

            {/* Subject */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
              <label style={{ fontSize: "0.82rem", fontWeight: 600, color: T.muted }}>Subject</label>
              <input type="text" name="subject" value={form.subject} onChange={handleChange}
                placeholder="Internship Inquiry"
                style={inputStyle(focused.subject)}
                onFocus={() => setFocused(f => ({...f,subject:true}))}
                onBlur={() => setFocused(f => ({...f,subject:false}))}
              />
            </div>

            {/* Message */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
              <label style={{ fontSize: "0.82rem", fontWeight: 600, color: T.muted }}>Message</label>
              <textarea name="message" rows={5} value={form.message} onChange={handleChange}
                placeholder="Tell us about your goals..." required
                style={{ ...inputStyle(focused.message), resize: "vertical" }}
                onFocus={() => setFocused(f => ({...f,message:true}))}
                onBlur={() => setFocused(f => ({...f,message:false}))}
              />
            </div>

            <button type="submit" style={{
              alignSelf: "center", padding: "0.9rem 3rem",
              background: status === "sent" ? "linear-gradient(135deg,#00c851,#007e33)" : grad,
              color: T.navy, fontWeight: 700, fontSize: "0.95rem",
              border: "none", borderRadius: 8, cursor: "pointer",
              marginTop: "0.6rem",
              transition: "background 0.3s",
            }}>
              {status === "sent" ? "✓ Message Sent!" : "Send Message"}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{
      background: T.deep,
      borderTop: "1px solid rgba(255,255,255,0.06)",
      padding: "2.5rem 5%",
      display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem",
    }}>
      <p style={{ color: T.muted, fontSize: "0.85rem" }}>
        © 2025 <a href="#" style={{ color: T.accent, textDecoration: "none" }}>SkillCraft Technology</a>. All rights reserved.
      </p>
      <p style={{ color: T.muted, fontSize: "0.85rem" }}>
        Built with ❤️ by an intern — <a href="#hero" style={{ color: T.accent, textDecoration: "none" }}>Back to top ↑</a>
      </p>
    </footer>
  );
}

/* ─── ROOT APP ───────────────────────────────────────────── */
export default function App() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const sections = ["hero","about","features","portfolio","contact"];
    const fn = () => {
      const current = sections.find(id => {
        const el = document.getElementById(id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 120 && rect.bottom > 120;
      });
      if (current) setActiveSection(current);
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <div style={{ fontFamily: "'Inter',sans-serif", background: T.navy, color: T.white, overflowX: "hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;900&family=Space+Grotesk:wght@400;600;700&display=swap" rel="stylesheet" />
      <Navbar activeSection={activeSection} />
      <Hero />
      <About />
      <Features />
      <Portfolio />
      <Contact />
      <Footer />
    </div>
  );
}