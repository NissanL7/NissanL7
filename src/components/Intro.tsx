import { useState } from "react";
import { disciplines } from "../data";
import { useInView, useProgress } from "../hooks";

export function Nav() {
  const [open, setOpen] = useState(false);
  const bar = useProgress<HTMLDivElement>("pass");
  const links = [
    ["About", "about"],
    ["Disciplines", "disciplines"],
    ["Immersive", "vespere"],
    ["Products", "products"],
    ["Lab", "lab"],
    ["Index", "index"],
  ];
  return (
    <header className="nav">
      <a href="#top" className="brand" aria-label="Nissan — back to top">
        <span className="brand-dot" />
        NISSAN
      </a>
      <button className="nav-toggle" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
      </button>
      <nav id="nav-links" className={open ? "open" : ""} aria-label="Sections">
        {links.map(([label, id]) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
      <div ref={bar} className="sr-only" />
    </header>
  );
}

export function Hero() {
  const words = [["Building", "Ideas"], ["Into", "Digital"], ["Experiences."]];
  let i = 0;
  return (
    <section id="top" className="hero" data-hero data-shape="0" data-x="0.235" data-y="0.25" data-my="1.25">
      <div className="hero-copy">
        <p className="hero-id">
          <strong>Nissan</strong>
          <span>Creative Technologist</span>
          <span>AI Enthusiast</span>
          <span>Digital Builder</span>
        </p>
        <h1 aria-label="Building Ideas Into Digital Experiences.">
          {words.map((line, l) => (
            <span className="line" key={l} aria-hidden>
              {line.map((w) => (
                <span className="word" key={w} style={{ animationDelay: `${0.25 + i++ * 0.11}s` }}>
                  {l === 2 ? <em>{w}</em> : w}{" "}
                </span>
              ))}
            </span>
          ))}
        </h1>
        <p className="hero-sub">
          Exploring artificial intelligence, engineering digital products, and creating immersive digital worlds through
          experimentation and technology.
        </p>
        <div className="actions">
          <a className="btn btn-solid" href="#vespere">
            Enter the work
          </a>
          <a className="btn" href="#about">
            Meet the builder
          </a>
        </div>
      </div>
      <p className="hero-hint">
        <span>Ten worlds in orbit</span>
        <span className="hint-fine">Select one to travel there</span>
      </p>
    </section>
  );
}

export function About() {
  const [ref, seen] = useInView<HTMLDivElement>(0.15);
  const scrub = useProgress<HTMLParagraphElement>("pass", (p) => {
    const spans = scrub.current?.querySelectorAll("span");
    if (!spans) return;
    const lit = Math.round(Math.min(1, Math.max(0, (p - 0.18) / 0.3)) * spans.length);
    spans.forEach((s, i) => s.classList.toggle("lit", i < lit));
  });
  const statement =
    "I enjoy transforming ambitious ideas into real projects, experimenting with emerging technologies and exploring the boundaries of what can be created with code, AI and creative engineering.";
  return (
    <section id="about" className="about" data-shape="1" data-x="0.34" data-alpha="0.32" data-my="1.6">
      <div ref={ref} className={`reveal ${seen ? "in" : ""}`}>
        <p className="kicker">About me</p>
        <h2>
          I'm Nissan — a student, technology enthusiast and <em>aspiring creative technologist</em> passionate about
          artificial intelligence, software development, interactive websites and digital experiences.
        </h2>
      </div>
      <p ref={scrub} className="scrub">
        {statement.split(" ").map((w, i) => (
          <span key={i}>{w} </span>
        ))}
      </p>
      <div className="duality">
        <div>
          <b>Useful</b>
          <p>One half of my work is building practical digital products that solve problems.</p>
        </div>
        <i aria-hidden>×</i>
        <div>
          <b>
            <em>Extraordinary</em>
          </b>
          <p>The other is creating visually immersive experiences that make technology feel extraordinary.</p>
        </div>
      </div>
      <p className="belief">
        I believe in learning by building, experimenting beyond conventional approaches and continuously improving the
        quality of what I create.
      </p>
    </section>
  );
}

export function Disciplines() {
  const [active, setActive] = useState(0);
  const ref = useProgress<HTMLElement>("pin", (p) => setActive(Math.min(6, Math.floor(p * 7))));
  const go = (i: number) => {
    const el = ref.current!;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((i + 0.5) / 7) * (el.offsetHeight - window.innerHeight), behavior: "smooth" });
  };
  const d = disciplines[active];
  return (
    <section ref={ref} id="disciplines" className="disc" data-shape={active + 2} data-x="0.23" data-my="1.35">
      <div className="disc-stage">
        <div className="disc-list">
          <p className="kicker">Creative disciplines</p>
          <ol>
            {disciplines.map((item, i) => (
              <li key={item.name} className={i === active ? "on" : ""}>
                <button onClick={() => go(i)} aria-current={i === active}>
                  <span>0{i + 1}</span>
                  {item.name}
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="disc-detail" key={active}>
          <h3>
            {d.name} <em>{d.sub}</em>
          </h3>
          <p>{d.text}</p>
          <small>Form shown: {d.form.toLowerCase()}</small>
        </div>
      </div>
    </section>
  );
}
