import { LangProvider } from "./lang.jsx";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Showcase from "./components/Showcase.jsx";
import Reels from "./components/Reels.jsx";
import { Marquee, Why, Steps, Contact, Footer, Fab } from "./components/Sections.jsx";

export default function App() {
  return (
    <LangProvider>
      <Nav />
      <Hero />
      <Marquee />
      <Showcase />
      <Reels />
      <Why />
      <Steps />
      <Contact />
      <Footer />
      <Fab />
    </LangProvider>
  );
}
