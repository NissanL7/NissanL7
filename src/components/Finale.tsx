import { useState } from "react";
import { GITHUB, projects } from "../data";
import { useInView } from "../hooks";

const loop = [
  ["Imagine", "Start with an ambitious idea, and describe what it should feel like."],
  ["Build", "Learn by building: get a real version running as early as possible."],
  ["Experiment", "Push past the conventional approach and see what breaks."],
  ["Refine", "Keep raising the quality until it earns its place."],
];

export function Method() {
  const [ref, seen] = useInView<HTMLElement>(0.3);
  return (
    <section ref={ref} id="method" className={`method ${seen ? "in" : ""}`}>
      <p className="kicker">How I work</p>
      <h2>
        A loop, <em>not a line.</em>
      </h2>
      <ol>
        {loop.map(([t, d], i) => (
          <li key={t} style={{ transitionDelay: `${i * 0.14}s` }}>
            <b>{t}</b>
            <p>{d}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Index() {
  const [hover, setHover] = useState(0);
  const image = projects[hover].image;
  return (
    <section id="index" className="index">
      <header>
        <p className="kicker">Index</p>
        <h2>All ten, one place.</h2>
      </header>
      <div className="index-body">
        <ul>
          {projects.map((p, i) => (
            <li key={p.id}>
              <a href={p.url} target="_blank" rel="noreferrer" onPointerEnter={() => setHover(i)} onFocus={() => setHover(i)}>
                <b>{p.name}</b>
                <span>{p.line}</span>
                <i aria-hidden>↗</i>
              </a>
            </li>
          ))}
        </ul>
        <div className="index-preview" aria-hidden>
          {image ? <img key={image} src={image} alt="" /> : <span>Nexara</span>}
        </div>
      </div>
    </section>
  );
}

export function Outro() {
  return (
    <footer id="contact" className="outro" data-shape="0" data-y="1.25" data-alpha="0.75" data-scale="0.8" data-my="1.3">
      <p className="kicker">What comes next</p>
      <h2>
        The universe is <em>still expanding.</em>
      </h2>
      <p>Follow the experiments as they happen, or go back to the beginning and pick another world.</p>
      <div className="actions">
        <a className="btn btn-solid" href={GITHUB} target="_blank" rel="noreferrer">
          GitHub — NissanL7 ↗
        </a>
        <a className="btn" href="#top">
          Return to orbit ↑
        </a>
      </div>
      <small>Designed around Nissan. Project previews are captures of the live sites.</small>
    </footer>
  );
}
