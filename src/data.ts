import vespereHero from "./assets/vespere-hero.webp";
import spaceEarth from "./assets/space-earth.webp";
import gtrHero from "./assets/gtr-hero.webp";
import cyberStreet from "./assets/cyber-street.webp";
import wildHero from "./assets/wild-hero.webp";
import wukongA from "./assets/wukong-a.webp";
import marks from "./assets/marks.webp";
import ytmp4 from "./assets/ytmp4.webp";
import study from "./assets/study-library.webp";

export type Project = {
  id: string;
  name: string;
  kind: "Immersive" | "Product" | "Experiment";
  line: string;
  url: string;
  image?: string;
  /** Add a public repository URL here and a "Source" link appears automatically. */
  repo?: string;
};

export const projects: Project[] = [
  { id: "vespere", name: "Maison Vespère", kind: "Immersive", line: "Luxury fragrance digital experience", url: "https://maison-vespire.vercel.app", image: vespereHero },
  { id: "space", name: "Journey Beyond Earth", kind: "Immersive", line: "Scroll-driven space exploration", url: "https://immersive-space-exploration.vercel.app", image: spaceEarth },
  { id: "gtr", name: "GT-R — Midnight Proving Ground", kind: "Immersive", line: "Cinematic automotive experience", url: "https://nissan-gtr-roan.vercel.app", image: gtrHero },
  { id: "cyber", name: "Cyberpunk City 2099", kind: "Immersive", line: "Futuristic megacity experience", url: "https://cyberpunk-city-ten.vercel.app", image: cyberStreet },
  { id: "wildlife", name: "Wildlife — The Living Planet", kind: "Immersive", line: "Immersive wildlife experience", url: "https://immersive-wildlife.vercel.app", image: wildHero },
  { id: "marks", name: "CBSE Marks Calculator", kind: "Product", line: "Student calculation and planning utility", url: "https://cbsemarkscalculator.vercel.app", image: marks },
  { id: "ytmp4", name: "YTmp4", kind: "Product", line: "Browser-based video and audio utility", url: "https://ytmp4-three.vercel.app", image: ytmp4 },
  { id: "studyverse", name: "CBSE StudyVerse", kind: "Product", line: "AI-powered educational platform", url: "https://cbsestudyverse.vercel.app", image: study },
  { id: "wukong", name: "Black Myth: Wukong — A Journey Written in Fate", kind: "Experiment", line: "Cinematic looping tribute", url: "https://blackmithwukomgweb.onrender.com", image: wukongA },
  { id: "nexara", name: "Nexara", kind: "Experiment", line: "Experimental digital experience", url: "https://nexara-nissanl7.vercel.app" },
];

export const byId = (id: string) => projects.find((p) => p.id === id)!;

export const GITHUB = "https://github.com/NissanL7";

export const disciplines = [
  { name: "Artificial Intelligence", sub: "and AI experimentation", text: "Probing what models can do, then finding where that becomes genuinely useful inside a product.", form: "A layered network" },
  { name: "Software", sub: "and application development", text: "Turning a problem into a tool that someone can open and use without instructions.", form: "A structured lattice" },
  { name: "Immersive Web", sub: "interactive development", text: "Pages that behave like places, where scrolling moves you through a story.", form: "A living surface" },
  { name: "3D Environments", sub: "graphics and digital worlds", text: "Geometry, light and material, composed in real time inside the browser.", form: "A knotted solid" },
  { name: "Motion", sub: "graphics and cinematic storytelling", text: "Timing, reveals and camera movement that tell you where to look and why.", form: "A twisting ribbon" },
  { name: "Automation", sub: "and intelligent workflows", text: "Handing repetitive steps to systems so attention can go to the interesting part.", form: "Interlocking loops" },
  { name: "Product", sub: "design and engineering", text: "Deciding what to build, what to leave out, and how the whole thing should feel.", form: "A device blueprint" },
];
