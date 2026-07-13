import React, { useContext } from "react";
import { motion } from "framer-motion";
import { ToggleContext } from "../Hooks/ThemeContext";

const stack = [
  { name: "React", icon: "/images/react.svg" },
  { name: "Ruby on Rails", icon: "/images/ruby_logo.png" },
  { name: "Node.js", icon: "/images/node_js_logo.png" },
  { name: "Webix", icon: "/images/webix_logo.png" },
  { name: "Tailwind", icon: "/images/tailwind.svg" },
];

const metrics = [
  { label: "Experience", value: "3 years in HR and payroll systems" },
  { label: "Current role", value: "Software Developer III at Jeonsoft" },
  { label: "Based in", value: "Rodriguez, Rizal, Philippines" },
];

export const Home = () => {
  const { isToggle } = useContext(ToggleContext);
  const heroCardBackground = isToggle
    ? "rgba(15, 23, 42, 0.92)"
    : "rgba(255, 255, 255, 0.82)";
  const portraitFrameBackground = isToggle
    ? "rgba(15, 23, 42, 0.78)"
    : "rgba(255, 255, 255, 0.55)";
  const focusBackground = isToggle
    ? "rgba(15, 23, 42, 0.95)"
    : "rgba(255, 255, 255, 0.82)";

  return (
    <section id="home" className="section-shell pt-[11.5rem] min-[390px]:pt-[12.5rem] min-[430px]:pt-56 md:pt-40">
      <div className="section-container">
        <div className="grid items-center gap-12 xl:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >
            <div className="section-label max-w-[280px] min-[430px]:max-w-none">
              Software Developer III with frontend and backend experience
            </div>

            <h1 className="section-title max-w-3xl">
              Building fast, reliable business systems with clean interfaces and
              strong engineering foundations.
            </h1>

            <p className="section-copy mt-6 max-w-2xl">
              I am Riejan Evangelista, a full stack web developer with 3 years
              of experience building HR and payroll solutions. My work spans
              frontend UI, backend services, API integration, and SQL
              optimization for large-scale reporting systems.
            </p>

            <div className="mt-8 grid gap-3 sm:flex sm:flex-row">
              <a
                href="#experience"
                className="glow-button w-full sm:w-auto"
              >
                View experience
              </a>
              <a
                href="#contact"
                className="ghost-button w-full sm:w-auto"
              >
                Start a conversation
              </a>
            </div>

            <div className="mt-10 grid gap-3 sm:flex sm:flex-wrap sm:items-center">
              <a
                href="https://www.linkedin.com/in/riejan-evangelista-cpe-b111b0247/"
                target="_blank"
                rel="noreferrer"
                className="ghost-button w-full !px-5 sm:w-auto"
              >
                <i className="fa-brands fa-linkedin mr-2" />
                LinkedIn
              </a>
              <a
                href="https://github.com/RieEvans"
                target="_blank"
                rel="noreferrer"
                className="ghost-button w-full !px-5 sm:w-auto"
              >
                <i className="fa-brands fa-github mr-2" />
                GitHub
              </a>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {metrics.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.12 }}
                  viewport={{ once: true }}
                  className="glass-panel rounded-[28px] p-5"
                >
                  <p
                    className="text-sm uppercase tracking-[0.2em]"
                    style={{ color: "var(--muted)" }}
                  >
                    {item.label}
                  </p>
                  <p className="mt-3 text-lg font-semibold" style={{ color: "var(--text)" }}>
                    {item.value}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative"
          >
            <div
              className={`glass-panel relative overflow-hidden rounded-[36px] p-5 md:p-7 ${
                isToggle ? "bg-slate-950/60" : ""
              }`}
              style={{ background: heroCardBackground }}
            >
              <div className="absolute inset-x-8 top-8 h-24 rounded-full bg-gradient-to-r from-amber-300/40 via-rose-300/30 to-sky-300/40 blur-3xl" />

              <div
                className="relative rounded-[30px] border border-white/40 p-4 shadow-2xl"
                style={{ background: portraitFrameBackground }}
              >
                <img
                  src="/images/my_profile.png"
                  alt="Riejan Evangelista portrait"
                  className="profile h-[420px] w-full rounded-[26px] object-cover md:h-[520px]"
                />
              </div>

              <div className="relative mt-6 grid gap-3 sm:grid-cols-2">
                {stack.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 + index * 0.08 }}
                    viewport={{ once: true }}
                    className="glass-panel flex items-center gap-3 rounded-2xl px-4 py-3"
                  >
                    <img src={item.icon} alt={item.name} className="h-10 w-10" />
                    <div>
                      <p className="text-sm" style={{ color: "var(--muted)" }}>
                        Core stack
                      </p>
                      <p className="font-semibold" style={{ color: "var(--text)" }}>
                        {item.name}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                className="mt-5 rounded-[24px] border border-white/40 px-5 py-4 shadow-xl backdrop-blur"
                style={{ background: focusBackground }}
              >
                <p
                  className="text-xs uppercase tracking-[0.25em]"
                  style={{ color: "var(--muted)" }}
                >
                  Focus
                </p>
                <p className="mt-2 font-semibold" style={{ color: "var(--text)" }}>
                  Full stack delivery, UI engineering, and high-volume system optimization
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
