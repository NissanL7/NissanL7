import Universe from "./scene/Universe";
import { About, Disciplines, Hero, Nav } from "./components/Intro";
import { Cyber, Gtr, Space, Vespere, Wildlife } from "./components/Immersive";
import Products from "./components/Products";
import Lab from "./components/Lab";
import { Index, Method, Outro } from "./components/Finale";

export default function App() {
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Universe />
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Disciplines />
        <Vespere />
        <Space />
        <Gtr />
        <Cyber />
        <Wildlife />
        <Products />
        <Lab />
        <Method />
        <Index />
      </main>
      <Outro />
    </>
  );
}
