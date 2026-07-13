import React, { useEffect, useState } from "react";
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
    return savedToggle !== null ? JSON.parse(savedToggle) : false;
  });

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoading(false);
    }, 900);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const theme = isToggle ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    document.body.dataset.theme = theme;
  }, [isToggle]);

  const handleToggle = () => {
    setToggle((current) => {
      const next = !current;
      localStorage.setItem("darkmodes", JSON.stringify(next));
      return next;
    });
  };

  if (loading) {
    return <LoadingState />;
  }

  return (
    <ToggleContext.Provider value={{ isToggle, setToggle: handleToggle }}>
      <main className={isToggle ? "theme-dark" : "theme-light"}>
        <Header />
        <Home />
        <About />
        <Projects />
        <Skills />
        <Contact />
        <Footer />
      </main>
    </ToggleContext.Provider>
  );
}
