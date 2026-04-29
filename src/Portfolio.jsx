import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Skills", "Projects", "Contact"];

const SKILLS = [
  {
    category: "Programming & Scripting",
    icon: "◈",
    color: "#00d4ff",
    items: ["C", "C++", "JavaScript", "TypeScript", "Basic Python"]
  },
  {
    category: "Frontend & Backend",
    icon: "⬡",
    color: "#7c3aed",
    items: ["React.js", "Node.js", "Express.js", "Java Servlets", "Tailwind CSS", "Bootstrap"]
  },
  {
    category: "DevOps & Cloud",
    icon: "⚙",
    color: "#f59e0b",
    items: ["Docker", "Docker Compose", "Jenkins (CI/CD)", "Git", "Nginx", "Linux"]
  },
  {
    category: "Databases",
    icon: "◉",
    color: "#10b981",
    items: ["MYSQL", "MongoDB"]
  },
  {
    category: "Tools & Platforms",
    icon: "⬢",
    color: "#6366f1",
    items: ["VS Code", "WSL", "Postman", "Docker", "Jenkins"]
  },
  {
    category: "Core Subjects",
    icon: "◈",
    color: "#19c480",
    items: ["DBMS", "Operating Systems (OS)", "Computer Networks (CN)", "DSA"]
  },
  {
    category: "AI Tools",
    icon: "✦",
    color: "#ec4899",
    items: ["GitHub Copilot", "Cursor", "Claude Code", "Vercel v0"]
  }
];

const FULLSTACK_PROJECTS = [

  { title: "Multi-Service Application", desc: "Designed and implemented a multi-service containerized application including React frontend, Node.js API, MongoDB database, Redis cache, and Nginx reverse proxy..", tag: "Full Stack", color: "#03a5c9", icon: "✦" },

  { title: "TrialBliss", desc: "A full-stack rental marketplace built with Node.js and EJS templating.", url: "https://majorproject1-25lq.onrender.com/listings/", tag: "Full Stack", color: "#7c3aed", icon: "✦" },
  { title: "SnippetHub", desc: "A full-stack code snippet management platform built with React and Node.js.", url: "https://snippethub.tech/", tag: "Full Stack", color: "#00d4ff", icon: "{ }" },
  { title: "Weather Dashboard", desc: "A real-time weather app using modern APIs with a clean, dynamic UI.", url: "https://mratunjaypatle.netlify.app/weatherapi", tag: "API", color: "#10b981", icon: "◎" },
];

const FRONTEND_PROJECTS = [
  { title: "SaladHub", desc: "A delicious food showcase app with elegant item listings and UI.", url: "https://saladhub.netlify.app/", tag: "Frontend", color: "#f59e0b", icon: "◈" },
  { title: "Calculator", desc: "A stylish multi-function calculator with modern design and layout.", url: "https://bittunormalcalculator.netlify.app/", tag: "Frontend", color: "#ec4899", icon: "⊞" },
];

function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); obs.disconnect(); }
    }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function Reveal({ children, delay = 0, style = {} }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(28px)",
      transition: `opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s`,
      ...style,
    }}>
      {children}
    </div>
  );
}

/* ── Navbar ── */
function Navbar({ dark, setDark }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // Close menu on resize to desktop
  useEffect(() => {
    const fn = () => { if (window.innerWidth > 768) setMenuOpen(false); };
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
        background: scrolled || menuOpen ? (dark ? "rgba(5,8,22,0.97)" : "rgba(255,255,255,0.97)") : "transparent",
        backdropFilter: scrolled || menuOpen ? "blur(18px)" : "none",
        borderBottom: scrolled || menuOpen ? `1px solid ${dark ? "rgba(0,212,255,0.1)" : "rgba(0,0,0,0.07)"}` : "none",
        transition: "background 0.4s",
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 1.2rem", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button onClick={() => scrollTo("home")} style={{ background: "none", border: "none", cursor: "pointer", padding: 0, fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "1.3rem", backgroundImage: "linear-gradient(90deg,#00d4ff,#7c3aed)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>MP</button>

          {/* Desktop nav */}
          <div className="desktop-nav" style={{ display: "flex", gap: "1.8rem", alignItems: "center" }}>
            {NAV_LINKS.map(l => (
              <button key={l} onClick={() => scrollTo(l.toLowerCase())} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Syne',sans-serif", fontWeight: 600, fontSize: "0.88rem", letterSpacing: "0.04em", color: dark ? "rgba(255,255,255,0.72)" : "rgba(0,0,0,0.65)", padding: "4px 0", transition: "color 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.color = "#00d4ff"}
                onMouseLeave={e => e.currentTarget.style.color = dark ? "rgba(255,255,255,0.72)" : "rgba(0,0,0,0.65)"}
              >{l}</button>
            ))}
            <button onClick={() => setDark(!dark)} style={{ background: "none", border: `1px solid ${dark ? "rgba(0,212,255,0.35)" : "rgba(0,0,0,0.2)"}`, borderRadius: 20, padding: "5px 14px", cursor: "pointer", color: dark ? "#00d4ff" : "#555", fontSize: "1rem", lineHeight: 1, transition: "all 0.2s" }}>{dark ? "☀" : "☾"}</button>
          </div>

          {/* Mobile right */}
          <div className="mobile-nav" style={{ display: "flex", gap: "0.8rem", alignItems: "center" }}>
            <button onClick={() => setDark(!dark)} style={{ background: "none", border: `1px solid ${dark ? "rgba(0,212,255,0.35)" : "rgba(0,0,0,0.2)"}`, borderRadius: 20, padding: "5px 12px", cursor: "pointer", color: dark ? "#00d4ff" : "#555", fontSize: "0.95rem", lineHeight: 1 }}>{dark ? "☀" : "☾"}</button>
            <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" style={{ background: "none", border: "none", cursor: "pointer", padding: "6px", display: "flex", flexDirection: "column", gap: 5, justifyContent: "center" }}>
              <span style={{ display: "block", width: 22, height: 2, background: dark ? "#fff" : "#0a0a1a", transition: "transform 0.3s, opacity 0.3s", transform: menuOpen ? "rotate(45deg) translateY(7px)" : "none" }} />
              <span style={{ display: "block", width: 22, height: 2, background: dark ? "#fff" : "#0a0a1a", opacity: menuOpen ? 0 : 1, transition: "opacity 0.3s" }} />
              <span style={{ display: "block", width: 22, height: 2, background: dark ? "#fff" : "#0a0a1a", transition: "transform 0.3s, opacity 0.3s", transform: menuOpen ? "rotate(-45deg) translateY(-7px)" : "none" }} />
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        <div style={{
          overflow: "hidden",
          maxHeight: menuOpen ? 320 : 0,
          transition: "max-height 0.38s ease",
          borderTop: menuOpen ? `1px solid ${dark ? "rgba(0,212,255,0.1)" : "rgba(0,0,0,0.06)"}` : "none",
        }}>
          <div style={{ padding: "1rem 1.5rem 1.5rem", display: "flex", flexDirection: "column", gap: "0.2rem" }}>
            {NAV_LINKS.map(l => (
              <button key={l} onClick={() => scrollTo(l.toLowerCase())} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Syne',sans-serif", fontWeight: 600, fontSize: "1rem", color: dark ? "rgba(255,255,255,0.8)" : "rgba(0,0,0,0.7)", padding: "0.7rem 0", textAlign: "left", borderBottom: `1px solid ${dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)"}` }}>{l}</button>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}

/* ── Hero ── */
function Hero({ dark }) {
  const [typed, setTyped] = useState("");
  const roles = ["Full Stack Developer", "React Enthusiast", "Problem Solver", "Goal-Oriented Dev"];
  const ri = useRef(0); const ci = useRef(0); const del = useRef(false);

  useEffect(() => {
    let timer;
    const tick = () => {
      const role = roles[ri.current];
      if (!del.current) {
        ci.current++;
        setTyped(role.slice(0, ci.current));
        if (ci.current === role.length) { del.current = true; timer = setTimeout(tick, 1600); return; }
      } else {
        ci.current--;
        setTyped(role.slice(0, ci.current));
        if (ci.current === 0) { del.current = false; ri.current = (ri.current + 1) % roles.length; }
      }
      timer = setTimeout(tick, del.current ? 45 : 90);
    };
    timer = setTimeout(tick, 600);
    return () => clearTimeout(timer);
  }, []);

  const scrollTo = (id) => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: "smooth" }); };

  return (
    <section id="home" style={{ minHeight: "100svh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", padding: "0 1.2rem" }}>
      <div style={{ position: "absolute", width: "min(520px,90vw)", height: "min(520px,90vw)", borderRadius: "50%", top: -100, right: -100, pointerEvents: "none", background: "radial-gradient(circle,rgba(0,212,255,0.09) 0%,transparent 68%)", animation: "orbPulse 7s ease-in-out infinite" }} />
      <div style={{ position: "absolute", width: "min(420px,80vw)", height: "min(420px,80vw)", borderRadius: "50%", bottom: -80, left: -80, pointerEvents: "none", background: "radial-gradient(circle,rgba(124,58,237,0.09) 0%,transparent 68%)", animation: "orbPulse 9s ease-in-out infinite 2s" }} />

      <div style={{ maxWidth: 1100, margin: "0 auto", width: "100%", paddingTop: 80 }}>
        <div className="hero-inner" style={{ display: "flex", alignItems: "center", gap: "3rem", flexWrap: "wrap" }}>
          {/* Avatar */}
          <div style={{ flexShrink: 0, animation: "fadeUp 0.8s ease 0.1s both", margin: "0 auto" }}>
            <div className="avatar-ring" style={{ borderRadius: "50%", background: "linear-gradient(135deg,#00d4ff,#7c3aed)", padding: 3 }}>
              <div className="avatar-inner" style={{ borderRadius: "50%", background: dark ? "linear-gradient(135deg,#0d1b3e,#1a0a3e)" : "linear-gradient(135deg,#e8f4ff,#f0ebff)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Syne',sans-serif", fontWeight: 800, color: dark ? "#00d4ff" : "#7c3aed" }}>MP</div>
            </div>
          </div>

          {/* Content */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: "'Syne',sans-serif", fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.2em", color: "#00d4ff", marginBottom: "0.6rem", animation: "fadeUp 0.8s ease 0.2s both" }}>WELCOME TO MY PORTFOLIO</div>

            <h1 className="hero-name" style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, lineHeight: 1.08, color: dark ? "#fff" : "#0a0a1a", margin: "0 0 0.5rem", animation: "fadeUp 0.8s ease 0.3s both" }}>
              Mratunjay<br />
              <span style={{ backgroundImage: "linear-gradient(90deg,#00d4ff,#7c3aed)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Patle</span>
            </h1>

            <div className="hero-role" style={{ fontFamily: "'Syne',sans-serif", fontWeight: 600, color: dark ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.5)", marginBottom: "1.4rem", minHeight: "1.8rem", animation: "fadeUp 0.8s ease 0.4s both" }}>
              {typed}<span style={{ display: "inline-block", width: 2, height: "1em", background: "#00d4ff", marginLeft: 3, verticalAlign: "middle", animation: "blink 1s step-end infinite" }} />
            </div>

            <p style={{ maxWidth: 520, lineHeight: 1.85, fontSize: "clamp(0.88rem,2.2vw,1rem)", color: dark ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.6)", marginBottom: "2rem", fontFamily: "'DM Sans',sans-serif", animation: "fadeUp 0.8s ease 0.5s both" }}>
              Building and optimizing cloud-native systems with AWS, automating workflows through CI/CD pipelines, and ensuring high availability and performance.
            </p>

            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", animation: "fadeUp 0.8s ease 0.6s both" }}>
              <button
                onClick={() => scrollTo("projects")}
                style={{ background: "linear-gradient(135deg,#00d4ff,#0099bb)", color: "#000", padding: "0.78rem 2rem", borderRadius: 50, border: "none", fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: "0.88rem", letterSpacing: "0.05em", cursor: "pointer", boxShadow: "0 4px 22px rgba(0,212,255,0.32)", transition: "transform 0.2s,box-shadow 0.2s", whiteSpace: "nowrap" }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,212,255,0.42)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 4px 22px rgba(0,212,255,0.32)"; }}
              >View Projects</button>

              <a
                href="/myresume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  border: `1.5px solid ${dark ? "rgba(0,212,255,0.38)" : "rgba(0,0,0,0.2)"
                    }`,
                  color: dark ? "#00d4ff" : "#333",
                  padding: "0.78rem 2rem",
                  borderRadius: 50,
                  textDecoration: "none",
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: "0.88rem",
                  letterSpacing: "0.05em",
                  transition: "background 0.2s",
                  whiteSpace: "nowrap",
                  display: "inline-block",
                }}
                onMouseEnter={(e) =>
                (e.currentTarget.style.background = dark
                  ? "rgba(0,212,255,0.09)"
                  : "rgba(0,0,0,0.04)")
                }
                onMouseLeave={(e) => (e.currentTarget.style.background = "")}
              >
                Download CV
              </a>
            </div>
          </div>
        </div>

        <div style={{ position: "absolute", bottom: 24, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, animation: "floatY 2s ease-in-out infinite" }}>
          <span style={{ fontFamily: "'Syne',sans-serif", fontSize: "0.6rem", letterSpacing: "0.18em", color: dark ? "rgba(255,255,255,0.28)" : "rgba(0,0,0,0.28)" }}>SCROLL</span>
          <div style={{ width: 1, height: 34, background: "linear-gradient(to bottom,#00d4ff,transparent)" }} />
        </div>
      </div>
    </section>
  );
}

/* ── About ── */
function About({ dark }) {
  const stats = [{ num: "5+", label: "Projects Built" }, { num: "2+", label: "Years Learning" }, { num: "10+", label: "Technologies" }];
  return (
    <section id="about" style={{ padding: "5rem 1.2rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <span style={{ fontFamily: "'Syne',sans-serif", fontSize: "0.72rem", letterSpacing: "0.2em", color: "#00d4ff", fontWeight: 700 }}> ABOUT</span>
            <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem,5vw,3rem)", color: dark ? "#fff" : "#0a0a1a", margin: "0.5rem 0 0" }}>Who Am I?</h2>
          </div>
        </Reveal>
        <div className="about-grid" style={{ display: "flex", gap: "2.5rem", alignItems: "flex-start", flexWrap: "wrap" }}>
          <Reveal delay={0.1} style={{ flex: 1, minWidth: "min(100%, 280px)" }}>
            <div style={{ padding: "2rem", borderRadius: 20, background: dark ? "linear-gradient(135deg,rgba(0,212,255,0.05),rgba(124,58,237,0.05))" : "linear-gradient(135deg,rgba(0,180,220,0.06),rgba(124,58,237,0.06))", border: `1px solid ${dark ? "rgba(0,212,255,0.12)" : "rgba(0,0,0,0.07)"}` }}>
              <p style={{ fontFamily: "'DM Sans',sans-serif", lineHeight: 1.9, fontSize: "clamp(0.9rem,2.2vw,1.05rem)", color: dark ? "rgba(255,255,255,0.72)" : "rgba(0,0,0,0.65)", margin: 0 }}>
                I am a passionate DevOps engineer with hands-on experience in AWS cloud services, CI/CD pipelines, and automation. With a strong foundation in cloud infrastructure and deployment strategies, I focus on building reliable, scalable, and efficient systems that deliver <strong style={{ color: "#00d4ff" }}>elegant and effective solutions</strong>. My experience, including my internship at Amazon, has strengthened my <strong style={{ color: "#7c3aed" }}>problem-solving mindset</strong> and ability to optimize workflows. I continuously learn and adapt to deliver high-quality, production-ready solutions.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.22} style={{ width: "100%", maxWidth: 340, margin: "0 auto" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {stats.map(s => (
                <div key={s.label} style={{ padding: "1.1rem 1.8rem", borderRadius: 14, background: dark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.03)", border: `1px solid ${dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.06)"}`, display: "flex", alignItems: "center", gap: "1.4rem" }}>
                  <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "2rem", backgroundImage: "linear-gradient(90deg,#00d4ff,#7c3aed)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{s.num}</span>
                  <span style={{ fontFamily: "'DM Sans',sans-serif", color: dark ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.55)", fontSize: "0.92rem" }}>{s.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── Skill Card ── */
function SkillCard({ s, dark, delay }) {
  const [hov, setHov] = useState(false);
  return (
    <Reveal delay={delay}>
      <div
        onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
        style={{ padding: "1.8rem", borderRadius: 18, background: dark ? "rgba(255,255,255,0.02)" : "#fff", border: `1px solid ${hov ? s.color + "55" : (dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)")}`, boxShadow: hov ? `0 16px 40px ${s.color}18` : "none", transform: hov ? "translateY(-5px)" : "translateY(0)", transition: "transform 0.3s,border-color 0.3s,box-shadow 0.3s", height: "100%" }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.2rem" }}>
          <span style={{ fontSize: "1.3rem", color: s.color }}>{s.icon}</span>
          <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: "0.95rem", color: dark ? "#fff" : "#0a0a1a", margin: 0 }}>{s.category}</h3>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
          {s.items.map(item => (
            <div key={item} style={{ display: "flex", alignItems: "center", gap: "0.55rem", fontFamily: "'DM Sans',sans-serif", fontSize: "0.88rem", color: dark ? "rgba(255,255,255,0.62)" : "rgba(0,0,0,0.65)" }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.color, flexShrink: 0 }} />
              {item}
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

function Skills({ dark }) {
  return (
    <section id="skills" style={{ padding: "5rem 1.2rem", background: dark ? "linear-gradient(180deg,transparent,rgba(124,58,237,0.04),transparent)" : "linear-gradient(180deg,transparent,rgba(124,58,237,0.03),transparent)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <span style={{ fontFamily: "'Syne',sans-serif", fontSize: "0.72rem", letterSpacing: "0.2em", color: "#7c3aed", fontWeight: 700 }}> SKILLS</span>
            <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem,5vw,3rem)", color: dark ? "#fff" : "#0a0a1a", margin: "0.5rem 0 0" }}>Technical Arsenal</h2>
          </div>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "1.2rem" }}>
          {SKILLS.map((s, i) => <SkillCard key={s.category} s={s} dark={dark} delay={i * 0.08} />)}
        </div>
      </div>
    </section>
  );
}

/* ── Project Card ── */
function ProjectCard({ proj, dark, delay }) {
  const [hov, setHov] = useState(false);
  return (
    <Reveal delay={delay}>
      <div
        onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
        style={{ borderRadius: 18, overflow: "hidden", background: dark ? "rgba(255,255,255,0.025)" : "#fff", border: `1px solid ${hov ? proj.color + "55" : (dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)")}`, boxShadow: hov ? `0 20px 50px ${proj.color}1e` : "none", transform: hov ? "translateY(-5px)" : "translateY(0)", transition: "transform 0.3s,border-color 0.3s,box-shadow 0.3s", height: "100%", display: "flex", flexDirection: "column" }}
      >
        <div style={{ height: 130, display: "flex", alignItems: "center", justifyContent: "center", background: `linear-gradient(135deg,${proj.color}22,${proj.color}08)`, borderBottom: `1px solid ${proj.color}22`, position: "relative" }}>
          <span style={{ fontFamily: "'Syne',sans-serif", fontSize: "3rem", fontWeight: 800, color: proj.color }}>{proj.icon}</span>
          <span style={{ position: "absolute", top: 10, right: 10, background: proj.color + "22", border: `1px solid ${proj.color}44`, color: proj.color, fontSize: "0.65rem", fontFamily: "'Syne',sans-serif", fontWeight: 700, letterSpacing: "0.1em", padding: "3px 9px", borderRadius: 20 }}>{proj.tag}</span>
        </div>
        <div style={{ padding: "1.3rem 1.4rem", flex: 1, display: "flex", flexDirection: "column" }}>
          <h4 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: "1rem", color: dark ? "#fff" : "#0a0a1a", margin: "0 0 0.5rem" }}>{proj.title}</h4>
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: "0.86rem", lineHeight: 1.7, color: dark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.55)", margin: "0 0 1.2rem", flex: 1 }}>{proj.desc}</p>
          <a href={proj.url} target="_blank" rel="noopener noreferrer"
            style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: "0.82rem", color: proj.color, textDecoration: "none", letterSpacing: "0.04em" }}
          >
            View Project
            <span style={{ display: "inline-block", transition: "transform 0.22s", transform: hov ? "translateX(5px)" : "translateX(0)" }}>→</span>
          </a>
        </div>
      </div>
    </Reveal>
  );
}

function Projects({ dark }) {
  const sub = (t) => <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: "0.76rem", letterSpacing: "0.14em", color: dark ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.32)", marginBottom: "1.3rem" }}>{t}</h3>;
  return (
    <section id="projects" style={{ padding: "5rem 1.2rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <span style={{ fontFamily: "'Syne',sans-serif", fontSize: "0.72rem", letterSpacing: "0.2em", color: "#10b981", fontWeight: 700 }}> WORK</span>
            <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem,5vw,3rem)", color: dark ? "#fff" : "#0a0a1a", margin: "0.5rem 0 0" }}>Featured Projects</h2>
          </div>
        </Reveal>
        {sub("FULL STACK")}
        <div className="projects-grid" style={{ display: "grid", gap: "1.2rem", marginBottom: "2.5rem" }}>
          {FULLSTACK_PROJECTS.map((p, i) => <ProjectCard key={p.title} proj={p} dark={dark} delay={i * 0.09} />)}
        </div>
        {sub("FRONTEND")}
        <div className="projects-grid-2" style={{ display: "grid", gap: "1.2rem" }}>
          {FRONTEND_PROJECTS.map((p, i) => <ProjectCard key={p.title} proj={p} dark={dark} delay={i * 0.09} />)}
        </div>
      </div>
    </section>
  );
}

/* ── Contact ── */
function Contact({ dark }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const send = () => {
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 3200);
  };

  const inp = { width: "100%", padding: "0.85rem 1.1rem", borderRadius: 12, fontSize: "0.92rem", fontFamily: "'DM Sans',sans-serif", background: dark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.03)", border: `1px solid ${dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}`, color: dark ? "#fff" : "#0a0a1a", outline: "none", boxSizing: "border-box", transition: "border-color 0.2s" };
  const focus = e => { e.target.style.borderColor = "#00d4ff"; };
  const blur = e => { e.target.style.borderColor = dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"; };

  return (
    <section id="contact" style={{ padding: "5rem 1.2rem", background: dark ? "linear-gradient(180deg,transparent,rgba(0,212,255,0.03),transparent)" : "linear-gradient(180deg,transparent,rgba(0,180,220,0.04),transparent)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <span style={{ fontFamily: "'Syne',sans-serif", fontSize: "0.72rem", letterSpacing: "0.2em", color: "#00d4ff", fontWeight: 700 }}>CONTACT</span>
            <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem,5vw,3rem)", color: dark ? "#fff" : "#0a0a1a", margin: "0.5rem 0 0" }}>Get In Touch</h2>
          </div>
        </Reveal>
        <div className="contact-grid" style={{ display: "grid", gap: "3rem" }}>
          <Reveal delay={0.1}>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
              <input style={inp} placeholder="Your Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} onFocus={focus} onBlur={blur} />
              <input style={inp} placeholder="Your Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} onFocus={focus} onBlur={blur} type="email" />
              <textarea style={{ ...inp, minHeight: 130, resize: "vertical" }} placeholder="Your Message" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} onFocus={focus} onBlur={blur} />
              <div style={{ display: "flex", gap: "0.9rem", flexWrap: "wrap" }}>
                <button onClick={send} style={{ flex: 1, minWidth: 120, background: sent ? "linear-gradient(135deg,#10b981,#059669)" : "linear-gradient(135deg,#00d4ff,#0099bb)", color: "#000", padding: "0.85rem", borderRadius: 12, border: "none", fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: "0.92rem", cursor: "pointer", transition: "background 0.4s", boxShadow: "0 4px 22px rgba(0,212,255,0.28)" }}>
                  {sent ? "✓ Message Sent!" : "Send Message"}
                </button>
                <a href="/myresume.pdf" target="_blank" rel="noopener noreferrer"
                  style={{ flex: 1, minWidth: 120, border: `1.5px solid ${dark ? "rgba(0,212,255,0.35)" : "rgba(0,0,0,0.15)"}`, color: dark ? "#00d4ff" : "#333", padding: "0.85rem", borderRadius: 12, textDecoration: "none", fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: "0.92rem", textAlign: "center", cursor: "pointer", transition: "background 0.2s", display: "block" }}
                  onMouseEnter={e => e.currentTarget.style.background = dark ? "rgba(0,212,255,0.08)" : "rgba(0,0,0,0.04)"}
                  onMouseLeave={e => e.currentTarget.style.background = ""}
                >My Resume</a>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div>
              <h3 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: "clamp(1.1rem,3vw,1.3rem)", color: dark ? "#fff" : "#0a0a1a", marginBottom: "0.5rem" }}>Let's Build Something</h3>
              <p style={{ fontFamily: "'DM Sans',sans-serif", color: dark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)", marginBottom: "1.8rem", lineHeight: 1.75, fontSize: "0.94rem" }}>Open to opportunities, collaborations, and interesting projects. Don't hesitate to reach out!</p>
              {[
                { icon: "✉", text: "mratunjaypatle05@gmail.com" },
                { icon: "✆", text: "+91 8815663707" },
                { icon: "◎", text: "Indore, India" },
              ].map(c => (
                <div key={c.text} style={{ display: "flex", alignItems: "center", gap: "0.9rem", marginBottom: "0.9rem", fontFamily: "'DM Sans',sans-serif", color: dark ? "rgba(255,255,255,0.65)" : "rgba(0,0,0,0.65)", fontSize: "0.9rem", wordBreak: "break-all" }}>
                  <span style={{ color: "#00d4ff", fontSize: "1rem", width: 20, flexShrink: 0 }}>{c.icon}</span>
                  {c.text}
                </div>
              ))}
              <div style={{ display: "flex", gap: "0.85rem", marginTop: "1.8rem", flexWrap: "wrap" }}>
                {[
                  { href: "https://github.com/Mratunjaypatle", label: "GH", col: "#e4e4e4" },
                  { href: "https://www.linkedin.com/in/mratunjay-patle-979501263", label: "LI", col: "#0a66c2" },
                  { href: "https://x.com/MratunjayPatle", label: "𝕏", col: "#1d9bf0" },
                ].map(s => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                    style={{ width: 44, height: 44, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}`, color: dark ? "rgba(255,255,255,0.7)" : "#444", textDecoration: "none", fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "0.75rem", transition: "all 0.22s" }}
                    onMouseEnter={e => { e.currentTarget.style.background = s.col + "22"; e.currentTarget.style.borderColor = s.col + "77"; e.currentTarget.style.color = s.col; e.currentTarget.style.transform = "translateY(-3px)"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = ""; e.currentTarget.style.borderColor = dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"; e.currentTarget.style.color = dark ? "rgba(255,255,255,0.7)" : "#444"; e.currentTarget.style.transform = ""; }}
                  >{s.label}</a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── App ── */
export default function App() {
  const [dark, setDark] = useState(true);
  return (
    <div style={{ minHeight: "100vh", width: "100%", overflowX: "hidden", background: dark ? "#050816" : "#f8f8f8", color: dark ? "#fff" : "#0a0a1a", transition: "background 0.4s,color 0.4s", fontFamily: "'DM Sans',sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@400;500;600&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
        html{scroll-behavior:smooth;}
        body{overflow-x:hidden;}
        ::selection{background:rgba(0,212,255,0.25);}

        @keyframes fadeUp  {from{opacity:0;transform:translateY(28px);}to{opacity:1;transform:translateY(0);}}
        @keyframes orbPulse{0%,100%{transform:scale(1);opacity:1;}50%{transform:scale(1.06);opacity:0.75;}}
        @keyframes floatY  {0%,100%{transform:translateX(-50%) translateY(0);}50%{transform:translateX(-50%) translateY(-9px);}}
        @keyframes blink   {0%,100%{opacity:1;}50%{opacity:0;}}

        /* Desktop defaults */
        .desktop-nav { display: flex !important; }
        .mobile-nav  { display: none  !important; }

        .hero-inner   { flex-direction: row; }
        .avatar-ring  { width: 180px; height: 180px; }
        .avatar-inner { width: 100%; height: 100%; font-size: 2.8rem; }
        .hero-name    { font-size: clamp(2rem, 5vw, 3.8rem); }
        .hero-role    { font-size: clamp(1rem, 2.5vw, 1.4rem); }

        .projects-grid   { grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); }
        .projects-grid-2 { grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); }
        .contact-grid    { grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); }

        /* Tablet */
        @media (max-width: 768px) {
          .desktop-nav { display: none  !important; }
          .mobile-nav  { display: flex  !important; }

          .hero-inner   { flex-direction: column; text-align: center; align-items: center; }
          .hero-name    { font-size: clamp(2.4rem, 9vw, 3.2rem); }
          .hero-role    { font-size: clamp(0.95rem, 4vw, 1.2rem); }
          .avatar-ring  { width: 150px; height: 150px; }
          .avatar-inner { font-size: 2.4rem; }

          .projects-grid   { grid-template-columns: 1fr 1fr; }
          .projects-grid-2 { grid-template-columns: 1fr 1fr; }
          .contact-grid    { grid-template-columns: 1fr; }
        }

        /* Mobile */
        @media (max-width: 480px) {
          .avatar-ring  { width: 120px; height: 120px; }
          .avatar-inner { font-size: 2rem; }
          .hero-name    { font-size: clamp(2rem, 11vw, 2.8rem); }

          .projects-grid   { grid-template-columns: 1fr; }
          .projects-grid-2 { grid-template-columns: 1fr; }
        }
      `}</style>
      <Navbar dark={dark} setDark={setDark} />
      <Hero dark={dark} />
      <About dark={dark} />
      <Skills dark={dark} />
      <Projects dark={dark} />
      <Contact dark={dark} />
      <footer style={{ textAlign: "center", padding: "1.8rem 1.2rem", borderTop: `1px solid ${dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)"}`, fontFamily: "'DM Sans',sans-serif", fontSize: "0.82rem", color: dark ? "rgba(255,255,255,0.28)" : "rgba(0,0,0,0.35)" }}>
        © 2026 Mratunjay Patle — Built with React ⚡
      </footer>
    </div>
  );
}