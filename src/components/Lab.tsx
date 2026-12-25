import { useEffect, useRef, useState } from "react";
import { reducedMotion, useInView } from "../hooks";
import Links from "./Links";
import a from "../assets/wukong-a.webp";
import b from "../assets/wukong-b.webp";
import c from "../assets/wukong-c.webp";

const frames = [
  { img: c, t: "I · The Awakening", alt: "Wukong tribute: close portrait behind gold title lettering" },
  { img: a, t: "II · The Needle Within", alt: "Wukong tribute: armoured figure drawing the needle" },
  { img: b, t: "IV · Heaven Remembers", alt: "Wukong tribute: a lone figure facing giants in mist" },
];

function Wukong() {
  const [i, setI] = useState(0);
  const [play, setPlay] = useState(() => !reducedMotion());
  const [ref, seen] = useInView<HTMLElement>(0.2, false);
  useEffect(() => {
    if (!play || !seen) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % frames.length), 3800);
    return () => clearInterval(id);
  }, [play, seen]);
  return (
    <article ref={ref} id="wukong" className="wk">
      <div className="wk-screen">
        {frames.map((f, n) => (
          <img key={f.t} src={f.img} alt={f.alt} className={n === i ? "on" : ""} aria-hidden={n !== i} />
        ))}
      </div>
      <div className="wk-reel">
        <button onClick={() => setPlay(!play)}>{play ? "Pause loop" : "Play loop"}</button>
        {frames.map((f, n) => (
          <button key={f.t} aria-pressed={n === i} onClick={() => (setI(n), setPlay(false))}>
            {f.t}
          </button>
        ))}
      </div>
      <div className="wk-copy">
        <p className="chapter">09 — Cinematic loop</p>
        <h3>
          Black Myth: Wukong <em>A Journey Written in Fate</em>
        </h3>
        <div>
          <p>
            A looping tribute in black and gold. The experiment: can a web page behave like an endless title sequence,
            with chapters, sound and no final frame?
          </p>
          <Links id="wukong" />
          <p className="fine">Unofficial fan tribute. Black Myth: Wukong belongs to Game Science.</p>
        </div>
      </div>
    </article>
  );
}

/** Generative study that stands in for Nexara: flowing contour lines, bent by the pointer. */
function Field() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!;
    const g = cv.getContext("2d")!;
    const mouse = { x: -999, y: -999 };
    let raf = 0;
    let visible = false;
    const still = reducedMotion();
    const draw = (t: number) => {
      const w = (cv.width = cv.clientWidth);
      const h = (cv.height = cv.clientHeight);
      for (let l = 0; l < 34; l++) {
        g.beginPath();
        for (let x = 0; x <= w + 8; x += 8) {
          let y =
            h * (l / 33) * 1.1 - h * 0.05 +
            Math.sin(x * 0.008 + l * 0.34 + t * 0.0006) * 34 * Math.sin((x / w) * Math.PI) +
            Math.sin(x * 0.021 - t * 0.0009 + l * 0.12) * 10;
          const d = Math.hypot(x - mouse.x, y - mouse.y);
          if (d < 160) y += ((y - mouse.y) / (d + 1)) * (160 - d) * 0.45;
          x ? g.lineTo(x, y) : g.moveTo(x, y);
        }
        g.strokeStyle = `hsla(${222 + l * 1.7}, 90%, 70%, ${0.12 + (l % 5 === 0 ? 0.4 : 0.1)})`;
        g.stroke();
      }
    };
    const loop = (t: number) => {
      draw(t);
      if (visible && !still) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(loop);
    });
    io.observe(cv);
    const move = (e: globalThis.PointerEvent) => {
      const r = cv.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    cv.addEventListener("pointermove", move);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      cv.removeEventListener("pointermove", move);
    };
  }, []);
  return <canvas ref={ref} aria-hidden />;
}

export default function Lab() {
  return (
    <section id="lab" className="lab">
      <header>
        <p className="kicker">The lab — creative gallery</p>
        <h2>
          Made to find out <em>what happens.</em>
        </h2>
      </header>
      <Wukong />
      <article id="nexara" className="nx">
        <Field />
        <div className="nx-copy">
          <p className="chapter">10 — Experimental</p>
          <h3>Nexara</h3>
          <p>An experimental digital experience.</p>
          <Links id="nexara" />
          <p className="fine">
            The artwork here is a generative study, not a screenshot. The linked deployment currently asks for a Vercel
            sign-in.
          </p>
        </div>
      </article>
    </section>
  );
}
