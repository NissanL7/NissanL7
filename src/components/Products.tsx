import { useState, type PointerEvent } from "react";
import { useInView } from "../hooks";
import Links from "./Links";
import marks from "../assets/marks.webp";
import ytmp4 from "../assets/ytmp4.webp";
import library from "../assets/study-library.webp";
import dash from "../assets/study-dash.webp";

function Browser({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div className="browser">
      <div className="browser-bar" aria-hidden>
        <i />
        <i />
        <i />
        <span>{url}</span>
      </div>
      <div className="browser-view">{children}</div>
    </div>
  );
}

const lenses = [
  { t: "Whole interface", d: "Everything a student needs on one page, calculated in the browser with nothing uploaded.", x: 50, y: 50, s: 1 },
  { t: "Enter marks", d: "Subject-by-subject entry with custom maximums. Add or remove subjects freely.", x: 8, y: 52, s: 1.85 },
  { t: "Read the result", d: "Percentage, total, average and target gap, with copy and share.", x: 90, y: 48, s: 2.2 },
  { t: "Plan ahead", d: "Target percentage, what-if scores, remaining exams and a best-five estimate.", x: 50, y: 100, s: 1.7 },
];

function Marks() {
  const [i, setI] = useState(0);
  const l = lenses[i];
  return (
    <article id="marks" className="prod marks">
      <div className="prod-copy">
        <p className="chapter">06 — Student utility</p>
        <h3>CBSE Marks Calculator</h3>
        <p>A calculation and planning utility that answers the questions students actually ask after an exam.</p>
        <div className="lens-list" role="group" aria-label="Explore the interface">
          {lenses.map((x, n) => (
            <button key={x.t} className={n === i ? "on" : ""} onClick={() => setI(n)} aria-pressed={n === i}>
              <b>{x.t}</b>
              <span>{x.d}</span>
            </button>
          ))}
        </div>
        <Links id="marks" />
      </div>
      <Browser url="cbsemarkscalculator.vercel.app">
        <img
          src={marks}
          alt="CBSE Marks Calculator showing six subjects and a calculated result of 91.67 percent"
          style={{ transformOrigin: `${l.x}% ${l.y}%`, transform: `scale(${l.s})` }}
        />
      </Browser>
    </article>
  );
}

const pipeline = [
  ["Paste", "Drop in a video, Shorts or direct media link."],
  ["Inspect", "See the available formats before committing."],
  ["Merge", "Separate video and audio streams are combined in the browser, so the file has sound."],
  ["Save", "Download MP4, WEBM or audio straight to the device."],
];

function Ytmp4() {
  const [ref, seen] = useInView<HTMLElement>(0.25);
  return (
    <article ref={ref} id="ytmp4" className={`prod yt ${seen ? "in" : ""}`}>
      <header>
        <div>
          <p className="chapter">07 — Media utility</p>
          <h3>YTmp4</h3>
        </div>
        <p>
          A browser-based video and audio utility, designed to be clean: no pop-ups and no trackers. The interesting
          engineering is in the merge step.
        </p>
      </header>
      <ol className="pipe">
        {pipeline.map(([t, d], i) => (
          <li key={t} style={{ transitionDelay: `${i * 0.18}s` }}>
            <b>{t}</b>
            <span>{d}</span>
          </li>
        ))}
      </ol>
      <Browser url="ytmp4-three.vercel.app">
        <img src={ytmp4} alt="YTmp4 inspecting demo media and listing a downloadable 720p MP4 with video and audio" />
      </Browser>
      <Links id="ytmp4" />
    </article>
  );
}

function Study() {
  const [front, setFront] = useState<"library" | "dash">("library");
  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--rx", String((e.clientY - r.top) / r.height - 0.5));
    e.currentTarget.style.setProperty("--ry", String((e.clientX - r.left) / r.width - 0.5));
  };
  return (
    <article id="studyverse" className="prod study">
      <div className="prod-copy">
        <p className="chapter">08 — Education platform</p>
        <h3>
          CBSE <em>StudyVerse</em>
        </h3>
        <p>
          An AI-powered educational platform for CBSE Class 10: official NCERT textbooks read beside page-linked practice,
          so studying and testing happen in the same place.
        </p>
        <ul className="feature-list">
          <li>Digital library across five subjects, with search</li>
          <li>Chapter reports and a revision queue</li>
          <li>Imported PDFs stay in your browser</li>
          <li>Guest mode, with optional sign-in to sync devices</li>
        </ul>
        <div className="toggle" role="group" aria-label="Choose screen">
          <button aria-pressed={front === "library"} onClick={() => setFront("library")}>
            Library
          </button>
          <button aria-pressed={front === "dash"} onClick={() => setFront("dash")}>
            Dashboard
          </button>
        </div>
        <Links id="studyverse" />
      </div>
      <div className="stack" onPointerMove={tilt}>
        <div className="stack-inner">
          <img src={library} alt="StudyVerse NCERT digital library" className={front === "library" ? "front" : "back"} />
          <img src={dash} alt="StudyVerse dashboard with reading progress and practice accuracy" className={front === "dash" ? "front" : "back"} />
        </div>
      </div>
    </article>
  );
}

export default function Products() {
  return (
    <section id="products" className="products">
      <header className="products-head">
        <p className="kicker">Functional products and digital tools</p>
        <h2>
          Less spectacle. <em>More use.</em>
        </h2>
      </header>
      <Marks />
      <Ytmp4 />
      <Study />
    </section>
  );
}
