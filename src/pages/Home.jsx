import { useContext } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ToggleContext } from "../Hooks/ThemeContext";

export const Home = () => {
  const { isToggle } = useContext(ToggleContext);
  const reducedMotion = useReducedMotion();
  const muted = isToggle ? "text-slate-300" : "text-slate-600";
  const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500";

  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className={`${isToggle ? "bg-slate-900 text-white" : "bg-slate-50 text-slate-900"} relative isolate overflow-hidden pb-16 pt-32 md:pb-20 md:pt-40 xl:flex xl:min-h-screen xl:items-center`}
    >
      <div aria-hidden="true" className={`pointer-events-none absolute -right-40 top-20 -z-10 h-[480px] w-[480px] rounded-full border-[60px] ${isToggle ? "border-slate-800" : "border-blue-100/60"}`} />
      <div className="mx-auto grid w-[90%] max-w-6xl items-center gap-12 xl:grid-cols-[1.3fr_1fr] xl:gap-16">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-500">Full Stack Developer</p>
          <h1 id="home-heading" className="mt-5 text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Hi, I&apos;m<br />
            Riejan <span className="text-blue-500">Evangelista.</span>
          </h1>
          <p className={`mt-6 max-w-lg text-base leading-8 ${muted}`}>
            I build, enhance, and maintain web applications, bringing together intuitive frontend experiences, reliable backend systems, and efficient database solutions. With 3 years of experience in full-stack development, I&apos;m driven by curiosity, continuous learning, and a passion for exploring new technologies. I enjoy turning ideas into practical solutions and finding smarter ways to build better software.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className={`${focus} inline-flex items-center gap-3 rounded-lg bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700`}>
              Explore my work <span aria-hidden="true">↗</span>
            </a>
            <a href="#contact" className={`${focus} rounded-lg border px-6 py-3.5 text-sm font-semibold transition-colors ${isToggle ? "border-slate-600 hover:bg-slate-800" : "border-slate-300 hover:bg-white"}`}>
              Let&apos;s talk
            </a>
          </div>
          <div className={`mt-8 flex flex-wrap items-center gap-5 text-sm ${muted}`}>
            <span className="text-xs">Find me on</span>
            <a href="https://github.com/RieEvans" target="_blank" rel="noopener noreferrer" className={`${focus} inline-flex items-center gap-2 rounded hover:text-blue-500`}>
              <i aria-hidden="true" className="fa-brands fa-github text-xl" /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/riejan-evangelista-cpe-b111b0247/" target="_blank" rel="noopener noreferrer" className={`${focus} inline-flex items-center gap-2 rounded hover:text-blue-500`}>
              <i aria-hidden="true" className="fa-brands fa-linkedin text-xl" /> LinkedIn
            </a>
          </div>
        </motion.div>

        <motion.figure
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative mx-auto hidden w-full max-w-sm xl:block xl:max-w-none"
        >
          <div aria-hidden="true" className="absolute -bottom-3 -right-3 left-5 top-5 rounded-[2rem] bg-blue-500" />
          <div className={`relative overflow-hidden rounded-[2rem] border-4 ${isToggle ? "border-slate-800 bg-slate-800" : "border-white bg-white"}`}>
            <img src="/images/leftImg.jpg" alt="Riejan Evangelista" width="640" height="800" className="aspect-[4/5] w-full object-cover object-top" />
            <figcaption className={`flex flex-wrap items-center justify-between gap-2 px-5 py-4 ${isToggle ? "bg-slate-800" : "bg-white"}`}>
              <span className="text-sm font-semibold">Always building. Always learning.</span>
              <span className="font-mono text-xs text-blue-500" aria-hidden="true">&lt;/&gt;</span>
            </figcaption>
          </div>
        </motion.figure>
      </div>
    </section>
  );
};

