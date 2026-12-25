import { useState, type CSSProperties, type PointerEvent } from "react";
import { useInView, useProgress } from "../hooks";
import Links from "./Links";
import vespereHero from "../assets/vespere-hero.webp";
import vespereNotes from "../assets/vespere-notes.webp";
import earth from "../assets/space-earth.webp";
import mars from "../assets/space-mars.webp";
import uranus from "../assets/space-uranus.webp";
import gtrCar from "../assets/gtr-car.webp";
import gtrTime from "../assets/gtr-time.webp";
import cyberTitle from "../assets/cyber-title.webp";
import cyberStreet from "../assets/cyber-street.webp";
import wildHero from "../assets/wild-hero.webp";
import wildElephant from "../assets/wild-elephant.webp";
import wildLeopard from "../assets/wild-leopard.webp";

const light = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

export function Vespere() {
  const [act, setAct] = useState(0);
  const ref = useProgress<HTMLElement>("pin", (p) => setAct(p > 0.55 ? 1 : 0));
  return (
    <section ref={ref} id="vespere" className="vsp">
      <div className="vsp-stage" onPointerMove={light}>
        <div className="vsp-copy">
          <p className="chapter">01 — Immersive experience</p>
          <h2>
            Maison
            <br />
            <em>Vespère</em>
          </h2>
          <p>
            A concept fragrance house built around one object: a procedurally modelled 3D flacon of crystal and champagne
            gold that you can turn by hand while the scent unfolds in three acts.
          </p>
          <dl className="vsp-notes">
            {[
              ["Object", "Real-time 3D flacon, drag to rotate"],
              ["Story", "Top, heart and base notes"],
              ["Craft", "Three.js and custom shaders"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <Links id="vespere" />
        </div>
        <div className="vsp-arch">
          <img src={vespereHero} alt="Maison Vespère hero: a crystal perfume flacon with a fluted gold cap" />
          <img
            src={vespereNotes}
            alt="Maison Vespère composition view listing top, heart and base notes beside the flacon"
            className={act ? "show" : "hide"}
          />
        </div>
      </div>
    </section>
  );
}

const worlds = [
  { img: earth, place: "Earth", au: "1.00", note: "Departure. Scroll is the throttle.", alt: "Earth from orbit with the Wayfarer-1 probe" },
  { img: mars, place: "Mars", au: "1.52", note: "Each stop becomes its own scene, with measured facts beside it.", alt: "Mars scene titled A world of rust" },
  { img: uranus, place: "Uranus", au: "19.2", note: "The voyage continues outward to distant exoplanets.", alt: "Uranus scene titled The planet on its side" },
];

export function Space() {
  const [stop, setStop] = useState(0);
  const ref = useProgress<HTMLElement>("pin", (p) => setStop(Math.min(2, Math.floor(p * 3))));
  return (
    <section ref={ref} id="space" className="spc">
      <div className="spc-stage">
        <header className="spc-head">
          <div>
            <p className="chapter">02 — Scroll-driven exploration</p>
            <h2>
              Journey <em>Beyond</em> Earth
            </h2>
          </div>
          <div className="spc-read" aria-live="polite">
            <span>Distance from Sun</span>
            <b>{worlds[stop].au} AU</b>
          </div>
        </header>
        <div className="spc-view">
          {worlds.map((w, i) => (
            <img key={w.place} src={w.img} alt={w.alt} className={i <= stop ? "open" : ""} />
          ))}
          <div className="spc-reticle" aria-hidden />
        </div>
        <footer className="spc-foot">
          <ol>
            {worlds.map((w, i) => (
              <li key={w.place} className={i === stop ? "on" : ""}>
                {w.place}
              </li>
            ))}
          </ol>
          <p>
            A cinematic voyage aboard the Wayfarer-1 probe in eleven scenes, using a real-time 3D solar system, scroll
            choreography and optional sound. {worlds[stop].note}
          </p>
          <Links id="space" />
        </footer>
      </div>
    </section>
  );
}

export function Gtr() {
  const ref = useProgress<HTMLElement>("pass");
  return (
    <section ref={ref} id="gtr" className="gtr">
      <div className="gtr-marquee" aria-hidden>
        MIDNIGHT PROVING GROUND — MIDNIGHT PROVING GROUND
      </div>
      <header>
        <p className="chapter">03 — Cinematic automotive</p>
        <h2>
          GT<i>-</i>R
        </h2>
        <p className="gtr-tag">Midnight Proving Ground</p>
      </header>
      <figure className="gtr-main">
        <img src={gtrCar} alt="A grey Nissan R35 GT-R under strip lighting in a concrete garage, from the project's opening scene" />
      </figure>
      <div className="gtr-lower">
        <div>
          <p>
            An interactive study of the Nissan R35, from takumi engine assembly to torque control. It reads like an
            engineering dossier that you can operate, not a brochure you scroll past.
          </p>
          <ul>
            <li>
              <b>1969 → 2024</b> a selectable lineage timeline
            </li>
            <li>
              <b>VR38DETT</b> an engine clean-room chapter
            </li>
            <li>
              <b>Under load</b> an educational powertrain model with synth audio
            </li>
          </ul>
          <Links id="gtr" />
          <p className="fine">Independent fan study. Not affiliated with Nissan Motor Co.</p>
        </div>
        <figure className="gtr-second">
          <img src={gtrTime} alt="GT-R lineage timeline with a line drawing of the 2007 R35" />
        </figure>
      </div>
    </section>
  );
}

export function Cyber() {
  const ref = useProgress<HTMLElement>("pin", (p) => {
    const el = ref.current?.querySelector(".cyb-alt b");
    if (el) el.textContent = String(Math.round(1200 - p * 1196)).padStart(4, "0");
  });
  const slices = 7;
  return (
    <section ref={ref} id="cyber" className="cyb">
      <div className="cyb-stage">
        <div className="cyb-city" role="img" aria-label="Cyberpunk City 2099: neon towers along a sky lane titled The Arterial">
          {Array.from({ length: slices }, (_, i) => (
            <span
              key={i}
              style={
                {
                  backgroundImage: `url(${cyberStreet})`,
                  backgroundPosition: `${(i / (slices - 1)) * 100}% 50%`,
                  "--d": (i % 2 ? -1 : 1) * (0.5 + ((i * 3) % 7) / 7),
                } as CSSProperties
              }
            />
          ))}
        </div>
        <div className="cyb-alt" aria-hidden>
          ALTITUDE <b>1200</b> M<i />
        </div>
        <div className="cyb-panel">
          <p className="chapter">04 — Futuristic megacity</p>
          <h2>
            Cyberpunk City <span>2099</span>
          </h2>
          <p>
            A descent from the cloud floor to the street: a real-time WebGL city with flying traffic, holograms, a glTF
            vehicle and synthesised sound, paced entirely by your scroll.
          </p>
          <Links id="cyber" />
        </div>
        <img className="cyb-inset" src={cyberTitle} alt="Cyberpunk City 2099 title gate with sound and silent entry" />
      </div>
    </section>
  );
}

const habitats = [
  { img: wildHero, name: "The opening", sub: "Five habitats, one film", alt: "Wildlife title over elephants on the savanna" },
  { img: wildElephant, name: "Savanna", sub: "Species files", alt: "African savanna elephant species file with conservation status" },
  { img: wildLeopard, name: "High Mountains", sub: "Snow leopard", alt: "Snow leopard species file in the high mountains chapter" },
];

export function Wildlife() {
  const [open, setOpen] = useState(0);
  const [ref, seen] = useInView<HTMLElement>(0.15);
  return (
    <section ref={ref} id="wildlife" className={`wld reveal ${seen ? "in" : ""}`}>
      <p className="chapter">05 — Immersive wildlife</p>
      <h2>
        <span style={{ backgroundImage: `url(${wildHero})` }}>Wildlife</span>
        <em>The Living Planet</em>
      </h2>
      <div className="wld-film">
        {habitats.map((h, i) => (
          <button
            key={h.name}
            className={i === open ? "on" : ""}
            onClick={() => setOpen(i)}
            onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)}
            onFocus={() => setOpen(i)}
            aria-pressed={i === open}
          >
            <img src={h.img} alt={h.alt} />
            <span>
              <b>{h.name}</b>
              {h.sub}
            </span>
          </button>
        ))}
      </div>
      <div className="wld-foot">
        <p>
          A chapter-by-chapter journey through savanna, rainforest, high mountains, Arctic and ocean, combining
          full-screen wildlife film with interactive species files for ten animals.
        </p>
        <Links id="wildlife" />
      </div>
    </section>
  );
}
