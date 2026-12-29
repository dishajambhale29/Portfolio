import { Toaster } from "sonner";
import { Footer } from "./components/Footer.jsx";
import { Navbar } from "./components/Navbar.jsx";
import { ScrollToTop } from "./components/ScrollToTop.jsx";
import { useTheme } from "./hooks/useTheme.js";
import { About } from "./sections/About.jsx";
import { Contact } from "./sections/Contact.jsx";
import { Hero } from "./sections/Hero.jsx";
import { Projects } from "./sections/Projects.jsx";
import { Services } from "./sections/Services.jsx";
import { Skills } from "./sections/Skills.jsx";

export default function App() {
  const { theme } = useTheme();

  return (
    <>
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-md focus:bg-ink focus:px-3 focus:py-2 focus:text-sm focus:text-canvas"
      >
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
      <Toaster theme={theme} position="top-center" closeButton />
    </>
  );
}
