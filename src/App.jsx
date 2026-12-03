import { useEffect, useState } from "react";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Projects } from "./pages/Project";
import { Skills } from "./pages/Skills";
import { Contact } from "./pages/Contact";
import { Header } from "./Header/Header";
import { Footer } from "./pages/Footer";
import { LoadingState } from "./components/LoadingState";
import { ToggleContext } from "./Hooks/ThemeContext";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [isToggle, setToggle] = useState(() => {
    const savedToggle = localStorage.getItem("darkmodes");
    return savedToggle !== null ? JSON.parse(savedToggle) : null;
  });

  // function to handle toggling 
  const handleToggle = () => {
    const newToggle = !isToggle;
    setToggle(newToggle);
    localStorage.setItem("darkmodes", JSON.stringify(newToggle)); //update localStorage
  };

  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    }
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleSectionNavigation = (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href^="#"]');
    if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
    const section = document.getElementById(link.getAttribute("href").slice(1));
    if (!section) return;
    event.preventDefault();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    section.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth", block: "start" });
    // Keep keyboard navigation at the destination without adding a URL fragment.
    if (!section.hasAttribute("tabindex")) {
      section.setAttribute("tabindex", "-1");
      section.addEventListener("blur", () => section.removeAttribute("tabindex"), { once: true });
    }
    section.focus({ preventScroll: true });
  };
  
  if (loading) {
    return <LoadingState />;
  }

  return (
    <>
      <main onClick={handleSectionNavigation}>
        <ToggleContext.Provider value={{ isToggle, setToggle: handleToggle }}>
          <Header />
          <Home />
          <About />
          <Projects />
          <Skills />
          <Contact />
          <Footer />
        </ToggleContext.Provider>
      </main>
    </>
  );
}
