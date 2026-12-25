"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import {
  Check,
  Compass,
  Layers,
  Palette,
  Rocket,
  Search,
  Sparkles,
  Target,
  TrendingUp,
  Wrench,
  BarChart3,
  Sprout,
  ArrowUpRight,
  ArrowUp,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
} from "lucide-react";

/* ---------- data ---------- */
const pillars = [
  {
    id: "strategy",
    num: "01",
    icon: Target,
    name: "Strategy",
    tagline: "Building the right direction for business success.",
    desc: "Build your business with direction, not assumptions. We bring clarity to business direction, confidence to decisions and structure to your roadmap.",
    image: "/images/sp-strategy.webp",
    services: ["Business Strategy", "Market Research", "Business Consulting", "Go-to-Market Strategy", "Revenue Planning", "Competitive Positioning"],
    outcomes: ["Clear business direction", "Better market understanding", "Defined positioning", "Actionable roadmap", "Informed decisions"],
  },
  {
    id: "branding",
    num: "02",
    icon: Palette,
    name: "Branding",
    tagline: "Creating powerful brands that stand out.",
    desc: "Build a brand people recognize, remember and trust. We create meaningful brand foundations and identities that help businesses stand out.",
    image: "/images/sp-branding.webp",
    services: ["Brand Strategy", "Brand Identity", "Brand Positioning", "Brand Communication", "Visual Identity", "Brand Development"],
    outcomes: ["Brand recognition", "Clear positioning", "Consistent communication", "Professional visual identity", "Stronger brand perception"],
  },
  {
    id: "development",
    num: "03",
    icon: Layers,
    name: "Development",
    tagline: "Building the foundation for business success.",
    desc: "Build the systems that make business operations stronger. We build digital platforms, infrastructure and connected systems that support operations.",
    image: "/images/sp-development.webp",
    services: ["Business Development", "Website & E-commerce Development", "Digital Infrastructure", "CRM Development", "Sales Funnel Development", "Automation Solutions"],
    outcomes: ["Digital foundation", "Lead management", "Structured sales", "Operational efficiency", "Connected systems"],
  },
  {
    id: "growth",
    num: "04",
    icon: TrendingUp,
    name: "Growth",
    tagline: "Driving visibility, customers and revenue.",
    desc: "Turn business opportunities into measurable growth. We help businesses improve visibility, attract relevant customers and create more conversion opportunities.",
    image: "/images/sp-growth.webp",
    services: ["Performance Marketing", "Lead Generation", "Customer Acquisition", "Conversion Optimization", "Revenue Growth", "Customer Retention"],
    outcomes: ["Business visibility", "Relevant enquiries", "Customer acquisition", "Conversion opportunities", "Performance marketing"],
  },
  {
    id: "scaling",
    num: "05",
    icon: Rocket,
    name: "Scaling",
    tagline: "Taking businesses to their next level.",
    desc: "Move from business growth to sustainable expansion. We help prepare businesses for structured expansion through stronger systems and processes.",
    image: "/images/sp-scaling.webp",
    services: ["Business Scaling Strategy", "Market Expansion", "Sales System Development", "Operational Optimization", "Growth Automation", "Expansion Strategy"],
    outcomes: ["Structured expansion", "Efficient operations", "Sales systems", "Process management", "Foundation for sustainable scaling"],
  },
];

const steps = [
  { icon: Search, name: "Discover", desc: "Understand the business, market, goals and current challenges." },
  { icon: Compass, name: "Strategize", desc: "Define priorities, positioning and a practical roadmap." },
  { icon: Wrench, name: "Build", desc: "Develop the brand, platforms, systems and required foundations." },
  { icon: Rocket, name: "Execute", desc: "Launch and implement the agreed solutions." },
  { icon: BarChart3, name: "Optimize", desc: "Review performance and improve what matters." },
  { icon: Sprout, name: "Scale", desc: "Strengthen systems and prepare for sustainable expansion." },
];

const work = [
  { title: "Business Strategy & Consulting", img: "/images/sp-work-strategy.webp", cls: "wide tall" },
  { title: "Branding & Identity", img: "/images/sp-work-branding.webp", cls: "tall" },
  { title: "Website & E-commerce Development", img: "/images/sp-work-web.webp", cls: "" },
  { title: "Performance Marketing & Lead Generation", img: "/images/sp-work-performance.webp", cls: "" },
  { title: "CRM & Business Automation", img: "/images/sp-work-crm.webp", cls: "" },
  { title: "Growth & Scaling Solutions", img: "/images/sp-work-growth.webp", cls: "wide full" },
];

const why = [
  { icon: Target, title: "Strategic Thinking", desc: "Every move grounded in direction, research and clarity." },
  { icon: Palette, title: "Integrated Solutions", desc: "Strategy, brand, systems and growth working as one." },
  { icon: Layers, title: "Technology-Driven", desc: "Modern digital infrastructure built to perform." },
  { icon: TrendingUp, title: "Performance-Focused", desc: "Work designed around outcomes that matter." },
  { icon: Rocket, title: "Growth-Oriented", desc: "Built not just to launch, but to scale." },
];

const philosophy = [
  ["01", "Strategy", "creates direction."],
  ["02", "Branding", "builds recognition."],
  ["03", "Development", "creates the foundation."],
  ["04", "Growth", "drives opportunities."],
  ["05", "Scaling", "prepares the business for expansion."],
];

const faqs = [
  {
    q: "What does SP Digital do?",
    a: "SP Digital is a business growth and scaling partner. We bring five pillars together — Strategy, Branding, Development, Growth and Scaling — to help businesses build stronger brands, digital foundations and growth systems.",
  },
  {
    q: "Who do you work with?",
    a: "We work with startups and entrepreneurs, small and medium businesses, established businesses, manufacturers and B2B companies, and e-commerce businesses.",
  },
  {
    q: "Can we start with just one pillar?",
    a: "Yes. You can begin with the area that matters most right now — such as a brand identity, a website, or a lead generation programme — or engage us across multiple pillars as one integrated partner.",
  },
  {
    q: "How does an engagement work?",
    a: "Every engagement follows a clear six-step approach: Discover, Strategize, Build, Execute, Optimize and Scale. We start by understanding your business, market, goals and challenges, then define priorities and a practical roadmap before building and launching.",
  },
  {
    q: "How do we get started?",
    a: "Share your business, goals and the challenges you want to solve using the contact form or WhatsApp. We will help you explore the right next step — no pressure, no jargon.",
  },
];

const audiences = ["Startups & entrepreneurs", "Small & medium businesses", "Established businesses", "Manufacturers & B2B", "E-commerce businesses"];
const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];
const WHATSAPP = "https://wa.me/910000000000";

/* ---------- JSON-LD ---------- */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://spdigital.in/#organization",
      name: "SP Digital",
      slogan: "Your Business Growth & Scaling Partner",
      description:
        "SP Digital helps businesses build smarter, grow stronger and scale further through Strategy, Branding, Development, Growth and Scaling solutions.",
      url: "https://spdigital.in/",
      email: "hello@spdigital.in",
      areaServed: "IN",
      knowsAbout: ["Business Strategy", "Branding", "Web Development", "Performance Marketing", "Business Scaling"],
    },
    {
      "@type": "FAQPage",
      "@id": "https://spdigital.in/#faq",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

/* ---------- small components ---------- */
function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <a href="#home" className="logo" aria-label="SP Digital home">
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <g fill={dark ? "#FFA62B" : "#16697A"}>
          <rect x="6" y="30" width="6" height="12" rx="1" />
          <rect x="15" y="25" width="6" height="17" rx="1" />
          <rect x="24" y="20" width="6" height="22" rx="1" />
          <rect x="33" y="14" width="6" height="28" rx="1" />
        </g>
        <path d="M4 27 L17 19 L25 23 L42 6" fill="none" stroke={dark ? "#9fd3dc" : "#FFA62B"} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M34 6 H43 V15" fill="none" stroke={dark ? "#9fd3dc" : "#FFA62B"} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="txt">
        <b style={dark ? { color: "#fff" } : undefined}>SP Digital</b>
        <span style={dark ? { color: "#9fd3dc" } : undefined}>Grow · Scale</span>
      </span>
    </a>
  );
}

function Count({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVal(to);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - t0) / 900, 1);
          setVal(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);

  return (
    <span ref={ref} aria-label={`${to}${suffix}`}>
      {val}
      {suffix}
    </span>
  );
}

/* ---------- page ---------- */
export default function Home() {
  const [solid, setSolid] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);
  const [openPillar, setOpenPillar] = useState<string | null>("strategy");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [active, setActive] = useState("");
  const [showTop, setShowTop] = useState(false);
  const [service, setService] = useState("Strategy");
  const [waLink, setWaLink] = useState("");
  const heroVisual = useRef<HTMLDivElement>(null);

  /* scroll: header state, progress bar, back-to-top */
  useEffect(() => {
    const onScroll = () => {
      setSolid(window.scrollY > 30);
      setShowTop(window.scrollY > 700);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const bar = document.getElementById("progress");
      if (bar) bar.style.width = `${h > 0 ? (window.scrollY / h) * 100 : 0}%`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* reveal on scroll */
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -50px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* active nav link */
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  /* mobile menu: escape + scroll lock */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = openMenu ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openMenu]);

  /* hero pointer parallax */
  const onHeroMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    const el = heroVisual.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    el.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  const onHeroLeave = () => {
    const el = heroVisual.current;
    if (!el) return;
    el.style.setProperty("--px", "0");
    el.style.setProperty("--py", "0");
  };

  /* work card spotlight */
  const onCardMove = (e: ReactMouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const pickService = (name: string) => setService(name);

  return (
    <div>
      <a href="#main" className="skip">Skip to content</a>
      <div id="progress" />
      <header id="hdr" className={solid || openMenu ? "solid" : ""}>
        <div className="wrap nav">
          <Logo />
          <nav className="nav-links" aria-label="Primary">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className={active === l.href ? "active" : ""} aria-current={active === l.href ? "true" : undefined}>
                {l.label}
              </a>
            ))}
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: ".7rem" }}>
            <a href="#contact" className="btn btn-dark nav-cta">Let&apos;s Talk <span className="arr">→</span></a>
            <button
              type="button"
              className="menu-btn"
              aria-label={openMenu ? "Close menu" : "Open menu"}
              aria-expanded={openMenu}
              aria-controls="mobile-nav"
              onClick={() => setOpenMenu((v) => !v)}
            >
              {openMenu ? "✕" : "☰"}
            </button>
          </div>
        </div>
        <div id="mobile-nav" className={`mobile-nav${openMenu ? " open" : ""}`}>
          <div className="mobile-nav-inner">
            {navLinks.map((l, i) => (
              <a key={l.href} href={l.href} onClick={() => setOpenMenu(false)}>
                <span>0{i + 1}</span><strong>{l.label}</strong>
              </a>
            ))}
            <a href="#contact" className="btn btn-amber" style={{ marginTop: "1.3rem", justifyContent: "center" }} onClick={() => setOpenMenu(false)}>
              Let&apos;s Talk <span className="arr">→</span>
            </a>
          </div>
        </div>
      </header>

      <main id="main">
        {/* HERO */}
        <section className="hero" id="home">
          <div className="wrap hero-grid">
            <div>
              <p className="eyebrow anim">Your Business Growth &amp; Scaling Partner</p>
              <h1 className="display anim">
                <span className="line">BUILD <span className="amber">SMARTER.</span></span>
                <span className="line">GROW <span className="serif teal">stronger.</span></span>
                <span className="line">SCALE <span className="hl">FURTHER.</span></span>
              </h1>
              <p className="lead anim d1">We help businesses transform ideas into strong brands, build powerful digital foundations, accelerate growth and create systems for sustainable scaling.</p>
              <div className="tagrow anim d1">
                <span>Strategy</span><i>✦</i><span>Branding</span><i>✦</i><span>Development</span><i>✦</i><span>Growth</span><i>✦</i><span>Scaling</span>
              </div>
              <div className="actions anim d2">
                <a href="#services" className="btn btn-amber">Explore Our Services <span className="arr">→</span></a>
                <a href="#contact" className="btn btn-ghost">Let&apos;s Discuss Your Business <span className="arr">↗</span></a>
              </div>
              <div className="proof anim d3">
                <div><b>05 <em>Pillars</em></b><span>One integrated system</span></div>
                <div><b>06 <em>Steps</em></b><span>Discover to scale</span></div>
                <div><b>360<em>°</em></b><span>Growth partnership</span></div>
              </div>
              <a href="#about" className="scroll-hint anim d4"><span /> Scroll to explore</a>
            </div>
            <div className="hero-visual anim d2" ref={heroVisual} onMouseMove={onHeroMove} onMouseLeave={onHeroLeave}>
              <div className="hv-main">
                <Image src="/images/sp-hero-main.webp" alt="Team strategy workshop" fill preload fetchPriority="high" sizes="(max-width: 1100px) 80vw, 40vw" />
              </div>
              <div className="hv-top">
                <Image src="/images/sp-hero-top.webp" alt="Business planning session" fill loading="eager" sizes="(max-width: 1100px) 45vw, 20vw" />
              </div>
              <div className="hv-sub">
                <Image src="/images/sp-hero-sub.webp" alt="Team collaboration" fill loading="eager" sizes="(max-width: 1100px) 45vw, 20vw" />
              </div>
              <div className="hv-badge" aria-hidden="true">
                <svg viewBox="0 0 100 100">
                  <defs><path id="circ" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" /></defs>
                  <text fontFamily="Space Grotesk" fontSize="10.5" fontWeight="600" letterSpacing="2.2" fill="#0E0E0E">
                    <textPath href="#circ">STRATEGY • BRANDING • GROWTH • SCALE • </textPath>
                  </text>
                  <circle cx="50" cy="50" r="12" fill="#0E0E0E" />
                  <path d="M46 50h8m-3-3 3 3-3 3" stroke="#FFA62B" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="hv-card"><span className="num">05</span><p>Growth pillars working as one partner</p></div>
              <div className="hv-dot" aria-hidden="true">✦</div>
            </div>
          </div>
        </section>

        {/* BIG MARQUEE */}
        <div className="big-marquee" aria-hidden="true">
          <div className="big-track">
            {[...Array(4)].flatMap((_, r) =>
              ["Strategy", "Branding", "Development", "Growth", "Scaling"].map((t, i) => (
                <span key={`${r}-${i}`}>{i % 2 ? <i>✦</i> : null}{t}{i % 2 ? null : <i>✦</i>}</span>
              ))
            )}
          </div>
        </div>

        {/* ABOUT */}
        <section id="about">
          <div className="wrap about-grid">
            <div className="about-media reveal">
              <div className="frame">
                <Image src="/images/sp-about.webp" alt="SP Digital team collaborating" fill sizes="(max-width: 900px) 100vw, 48vw" />
              </div>
              <div className="mini"><i>✦</i><b>More than an agency</b></div>
              <div className="stamp"><b>05</b><span>Growth Pillars One Partner</span></div>
            </div>
            <div className="about-copy">
              <div className="reveal sec-head">
                <p className="eyebrow">About SP Digital</p>
                <h2 className="display">MORE THAN AN AGENCY.<br /><span className="serif teal">Your partner</span> IN BUSINESS GROWTH.</h2>
              </div>
              <p className="lead reveal">Every successful business starts with an idea. Turning it into a recognized, growing and scalable business requires direction, positioning, systems and execution. SP Digital brings these together through a five-pillar business growth approach.</p>
              <p className="lead reveal">We believe every business deserves the opportunity to grow. We bring strategy, branding, development, performance marketing and scaling solutions together through one integrated approach.</p>
              <div className="mv-grid reveal">
                <div className="mv"><h4>Mission</h4><p>To empower businesses with strategies, creative solutions, digital infrastructure and growth systems that help them build stronger, more sustainable businesses.</p></div>
                <div className="mv"><h4>Vision</h4><p>To become a trusted business growth and scaling partner for companies building, transforming and expanding their businesses.</p></div>
              </div>
              <div className="reveal" style={{ marginTop: "2rem" }}>
                <a href="#contact" className="btn btn-dark">Let&apos;s Talk About Your Business <span className="arr">→</span></a>
              </div>
            </div>
          </div>
        </section>

        {/* PHILOSOPHY */}
        <section className="phil-section">
          <div className="wrap">
            <div className="phil-grid reveal">
              {philosophy.map(([n, k, v]) => (
                <div className="phil" key={k}><b><i>{n}</i>{k}</b><span>{v}</span></div>
              ))}
            </div>
          </div>
        </section>

        {/* STATS */}
        <div className="stats">
          <div className="wrap stats-grid">
            <div className="stat reveal"><b><Count to={5} /></b><span>Core growth pillars — strategy to scale</span></div>
            <div className="stat reveal"><b><Count to={6} /></b><span>Step process from discover to scale</span></div>
            <div className="stat reveal"><b><Count to={360} suffix="°" /></b><span>Integrated brand, digital &amp; growth</span></div>
            <div className="stat reveal"><b><Count to={1} /></b><span>Accountable growth partner</span></div>
          </div>
        </div>

        {/* SERVICES ACCORDION */}
        <section className="services" id="services">
          <div className="wrap">
            <div className="srv-head">
              <div className="sec-head reveal">
                <p className="eyebrow">Our Services</p>
                <h2 className="display">BUILT TO MOVE YOUR BUSINESS <span className="serif teal">forward.</span></h2>
              </div>
              <p className="reveal" style={{ maxWidth: 380, color: "var(--muted)", lineHeight: 1.7, fontSize: ".95rem" }}>
                Five focused pillars, each with clear services and real outcomes. Tap a pillar to explore what your business needs.
              </p>
            </div>
            <div className="acc reveal">
              {pillars.map((p) => {
                const Icon = p.icon;
                const open = openPillar === p.id;
                return (
                  <div className={`acc-item${open ? " open" : ""}`} id={p.id} key={p.id}>
                    <button
                      type="button"
                      className="acc-btn"
                      aria-expanded={open}
                      aria-controls={`panel-${p.id}`}
                      onClick={() => setOpenPillar(open ? null : p.id)}
                    >
                      <span className="acc-left">
                        <span className="acc-num">{p.num}</span>
                        <span className="acc-ic" aria-hidden="true"><Icon size={18} /></span>
                        <span className="acc-title">{p.name}</span>
                      </span>
                      <span className="acc-right">
                        <span className="acc-desc">{p.tagline}</span>
                        <span className="acc-icon" aria-hidden="true">+</span>
                      </span>
                    </button>
                    <div className="acc-panel" id={`panel-${p.id}`} role="region" aria-label={`${p.name} details`} inert={!open}>
                      <div className="acc-inner">
                        <div>
                          <p className="tagline">{p.tagline}</p>
                          <p>{p.desc}</p>
                          <div className="acc-lists">
                            <div>
                              <h5>Services</h5>
                              <ul>{p.services.map((s) => <li key={s}>{s}</li>)}</ul>
                            </div>
                            <div className="ach">
                              <h5>What this helps achieve</h5>
                              <ul>{p.outcomes.map((o) => <li key={o}><b><Check size={14} style={{ display: "inline", verticalAlign: "-2px" }} /></b>{o}</li>)}</ul>
                            </div>
                          </div>
                          <a href="#contact" className="acc-cta" onClick={() => pickService(p.name)}>
                            <Icon size={14} /> Let&apos;s build your {p.name.toLowerCase()} <ArrowUpRight size={14} />
                          </a>
                        </div>
                        <div className="acc-photo">
                          <Image src={p.image} alt={`${p.name} — SP Digital`} fill sizes="(max-width: 900px) 100vw, 42vw" />
                          <span className="chip">{p.num} / {p.name}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="caps reveal">
              <strong>Growth supporting capabilities</strong>
              <div className="chips">
                {["Meta Ads", "Google Ads", "Social Media Marketing", "SEO", "Content Marketing", "E-commerce Marketing", "Landing Page Optimization"].map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="process grain" id="process">
          <div className="wrap" style={{ position: "relative", zIndex: 2 }}>
            <div className="proc-head">
              <div className="sec-head reveal">
                <p className="eyebrow light">Our Approach</p>
                <h2 className="display">FROM IDEA TO <span className="serif" style={{ color: "var(--amber)" }}>sustainable scale.</span></h2>
              </div>
              <p className="reveal" style={{ maxWidth: 400, color: "#b9b5ae", lineHeight: 1.75, fontSize: ".95rem" }}>
                A clear process that keeps strategy, execution and growth aligned — so every step moves your business forward with purpose.
              </p>
            </div>
            <div className="proc-flow">
              {steps.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div className="step reveal" key={s.name} style={{ transitionDelay: `${i * 70}ms` }}>
                    <div className="node"><Icon size={22} /></div>
                    <span className="no">STEP 0{i + 1}</span>
                    <h3>{s.name}</h3>
                    <p>{s.desc}</p>
                  </div>
                );
              })}
            </div>
            <div className="chain reveal">
              {["Idea", "Strategy", "Brand", "Development", "Growth", "Scale"].map((c, i) => (
                <span key={c} style={{ display: "inline-flex", gap: ".7rem", alignItems: "center" }}>
                  <b style={i === 5 ? { color: "var(--amber)" } : undefined}>{c}</b>
                  {i < 5 && <i>→</i>}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* WORK */}
        <section id="work">
          <div className="wrap">
            <div className="work-head">
              <div className="sec-head reveal">
                <p className="eyebrow">Our Work</p>
                <h2 className="display">IDEAS INTO EXECUTION.<br /><span className="serif teal">Strategy into results.</span></h2>
              </div>
              <p className="reveal" style={{ maxWidth: 360, color: "var(--muted)", lineHeight: 1.7, fontSize: ".95rem" }}>
                A look at the kinds of business challenges we solve across strategy, brand, digital and growth.
              </p>
            </div>
            <div className="work-grid">
              {work.map((w, i) => (
                <article className={`work-card reveal ${w.cls}`} key={w.title} onMouseMove={onCardMove} style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
                  <Image src={w.img} alt={w.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 40vw" />
                  <div className="over" />
                  <div className="body">
                    <div><small>Case Study Area · 0{i + 1}</small><h3>{w.title}</h3></div>
                    <span className="go" aria-hidden="true">↗</span>
                  </div>
                </article>
              ))}
            </div>
            <div className="work-note reveal">
              <span>◆</span>
              <p><b>Recommended case study structure:</b> Client/Industry → Challenge → Objective → SP Digital Approach → Solutions Delivered → Implementation → Measurable Outcomes. We publish only verified outcomes.</p>
            </div>
          </div>
        </section>

        {/* WHY */}
        <section className="why" id="why">
          <div className="wrap why-grid">
            <div>
              <div className="sec-head reveal">
                <p className="eyebrow">Why SP Digital</p>
                <h2 className="display">BUILT FOR CLARITY.<br /><span className="serif teal">Driven by growth.</span></h2>
                <p>We combine strategic thinking with creative and technical execution — so your business doesn&apos;t just look better, it works better.</p>
              </div>
              <div className="why-list">
                {why.map((w) => {
                  const Icon = w.icon;
                  return (
                    <div className="why-item reveal" key={w.title}>
                      <span className="ic"><Icon size={18} /></span>
                      <div><h3>{w.title}</h3><p>{w.desc}</p></div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="why-right">
              <div className="why-photo reveal">
                <Image src="/images/sp-why.webp" alt="Business partners in discussion" fill sizes="(max-width: 900px) 100vw, 45vw" />
                <div className="over" />
                <p>Strategy creates direction. <span className="serif">Scaling creates the future.</span></p>
              </div>
              <div className="aud-card reveal">
                <h4>Who We Work With</h4>
                <div className="aud-tags">
                  {audiences.map((a) => <span key={a}>{a}</span>)}
                </div>
              </div>
              <div className="why-cta reveal">
                <div><h3>Ready to build your next growth story?</h3><p>Let&apos;s talk about where your business is headed.</p></div>
                <a href="#contact" className="btn btn-dark">Start the Conversation <span className="arr">→</span></a>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="faq" id="faq">
          <div className="wrap faq-grid">
            <div className="reveal">
              <div className="sec-head">
                <p className="eyebrow">FAQ</p>
                <h2 className="display">QUESTIONS, <span className="serif teal">answered.</span></h2>
                <p>Everything you need to know before starting a conversation with SP Digital.</p>
              </div>
              <div className="faq-cta">
                <div><h3>Still have a question?</h3><p>Tell us what you&apos;re working on and we&apos;ll point you in the right direction.</p></div>
                <a href="#contact" className="btn btn-dark">Ask Us <span className="arr">→</span></a>
              </div>
            </div>
            <div className="faq-list reveal">
              {faqs.map((f, i) => {
                const open = openFaq === i;
                return (
                  <div className={`faq-item${open ? " open" : ""}`} key={f.q}>
                    <h3>
                      <button
                        type="button"
                        className="faq-q"
                        aria-expanded={open}
                        aria-controls={`faq-a-${i}`}
                        onClick={() => setOpenFaq(open ? null : i)}
                      >
                        <span>{f.q}</span>
                        <span className="fi" aria-hidden="true">+</span>
                      </button>
                    </h3>
                    <div className="faq-a" id={`faq-a-${i}`} role="region" aria-label={f.q} inert={!open}>
                      <div><p>{f.a}</p></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact">
          <div className="wrap contact-grid">
            <div className="reveal">
              <div className="sec-head">
                <p className="eyebrow">Contact Us</p>
                <h2 className="display">LET&apos;S TALK ABOUT YOUR NEXT <span className="serif teal">growth opportunity.</span></h2>
                <p>Tell us about your business, your goals and the challenges you want to solve. Our team will help you explore the right next step.</p>
              </div>
              <div className="contact-info">
                <a href="mailto:hello@spdigital.in" className="c-item"><span className="c-ic"><Mail size={17} /></span><span><small>Email</small><span>hello@spdigital.in</span></span></a>
                <a href="tel:+910000000000" className="c-item"><span className="c-ic"><Phone size={17} /></span><span><small>Phone</small><span>+91 00000 00000</span></span></a>
                <div className="c-item"><span className="c-ic"><MapPin size={17} /></span><span><small>Location</small><span>Add your business address</span></span></div>
              </div>
              <p className="placeholder">* Contact details above are placeholders — add your verified official email, phone number and business address.</p>
            </div>
            <form
              className="reveal"
              onSubmit={(e) => {
                e.preventDefault();
                const f = new FormData(e.currentTarget);
                const text = encodeURIComponent(
                  `Hi SP Digital, I'm ${f.get("name") || ""}${f.get("business") ? ` from ${f.get("business")}` : ""}. Service needed: ${f.get("service")}. ${f.get("message") || ""}`
                );
                const url = `${WHATSAPP}?text=${text}`;
                setWaLink(url);
                window.open(url, "_blank", "noopener");
              }}
            >
              <h3>Start a conversation</h3>
              <div className="form-grid">
                <div><label htmlFor="name">Full Name</label><input id="name" name="name" required autoComplete="name" className="field" placeholder="Your name" /></div>
                <div><label htmlFor="business">Business / Company</label><input id="business" name="business" autoComplete="organization" className="field" placeholder="Your company" /></div>
                <div><label htmlFor="email">Email</label><input id="email" name="email" type="email" required autoComplete="email" className="field" placeholder="you@company.com" /></div>
                <div><label htmlFor="phone">Phone</label><input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" className="field" placeholder="+91 ..." /></div>
                <div><label htmlFor="industry">Industry</label><input id="industry" name="industry" autoComplete="organization-title" className="field" placeholder="e.g. E-commerce, Manufacturing" /></div>
                <div>
                  <label htmlFor="service">Service Required</label>
                  <select id="service" name="service" className="field" value={service} onChange={(e) => setService(e.target.value)}>
                    <option>Strategy</option><option>Branding</option><option>Development</option><option>Growth</option><option>Scaling</option><option>Multiple Services</option>
                  </select>
                </div>
                <div className="full"><label htmlFor="message">Business Requirements</label><textarea id="message" name="message" rows={4} className="field" placeholder="Tell us about your goals and challenges..." /></div>
              </div>
              <div className="form-foot">
                <button type="submit" className="btn btn-amber">Let&apos;s Start the Conversation <span className="arr">→</span></button>
                <span>Opens WhatsApp with your message</span>
              </div>
              {waLink && (
                <p className="form-note" role="status">
                  WhatsApp should have opened in a new tab with your message. If it didn&apos;t, <a href={waLink} target="_blank" rel="noopener">open WhatsApp</a> or <a href="mailto:hello@spdigital.in">email us</a>.
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer>
        <div className="wrap">
          <div className="foot-top">
            <div className="foot-brand">
              <Logo dark />
              <p>Your Business Growth &amp; Scaling Partner. We help businesses build, grow and scale through integrated business solutions.</p>
              <p className="ftag">Strategy. Branding. Development. Growth. Scaling.</p>
            </div>
            <div className="foot-col">
              <h5>Quick Links</h5>
              <ul>
                <li><a href="#home">Home</a></li><li><a href="#about">About Us</a></li><li><a href="#services">Our Services</a></li><li><a href="#work">Our Work</a></li><li><a href="#process">Our Process</a></li><li><a href="#faq">FAQ</a></li><li><a href="#contact">Contact Us</a></li>
              </ul>
            </div>
            <div className="foot-col">
              <h5>Services</h5>
              <ul>{pillars.map((p) => <li key={p.id}><a href={`#${p.id}`}>{p.name}</a></li>)}</ul>
            </div>
          </div>
          <div className="foot-word" aria-hidden="true">SP DIGITAL</div>
          <div className="foot-bottom"><p>© {new Date().getFullYear()} SP Digital. All rights reserved.</p><p>Strategy. Branding. Development. Growth. Scaling.</p></div>
        </div>
      </footer>

      <div className="float-stack">
        <button type="button" className={`to-top${showTop ? " show" : ""}`} aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <ArrowUp size={18} />
        </button>
        <a className="fab" href={`${WHATSAPP}?text=Hi%20SP%20Digital%2C%20I%27d%20like%20to%20discuss%20my%20business%20growth.`} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
          <MessageCircle size={19} />
          <span>WhatsApp</span>
        </a>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
