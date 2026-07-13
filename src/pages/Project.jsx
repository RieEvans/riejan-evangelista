import React, { useContext } from "react";
import { motion } from "framer-motion";
import { ToggleContext } from "../Hooks/ThemeContext";

const responsibilities = [
  "Optimized report generation workflows by resolving performance bottlenecks that caused slow processing, server crashes, and memory issues during large-scale exports.",
  "Built and maintained backend services using Ruby on Rails and Node.js for business logic, authentication, and system integrations.",
  "Developed frontend features with JavaScript and Webix, including dynamic UI behavior, animations, and automated data generation tools.",
  "Improved Microsoft SQL Server query performance for high-volume reports, helping reduce processing time by up to 50%.",
  "Conducted code reviews, validated subordinate tasks, and guided teammates toward more efficient and maintainable solutions.",
  "Worked closely with QA, Support, and Project Managers to support stable deployments and reliable production environments.",
];

const stack = [
  "JavaScript",
  "Node.js",
  "Ruby on Rails",
  "Docker",
  "Microsoft SQL Server",
];

export const Projects = () => {
  const { isToggle } = useContext(ToggleContext);

  const accentStyles = {
    badgeBackground: isToggle
      ? "rgba(34, 197, 94, 0.16)"
      : "rgba(134, 239, 172, 0.26)",
    badgeBorder: isToggle
      ? "rgba(134, 239, 172, 0.28)"
      : "rgba(34, 197, 94, 0.26)",
    badgeText: isToggle ? "#dcfce7" : "#166534",
    cardBackground: isToggle
      ? "rgba(15, 23, 42, 0.52)"
      : "rgba(240, 253, 244, 0.82)",
    checkBackground: "#86efac",
    checkText: "#14532d",
  };

  return (
    <section id="experience" className="section-shell">
      <div className="section-container">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="section-label">Project experience</div>
            <h2 className="section-title max-w-3xl">
              Software Developer III at Jeonsoft Corporation
            </h2>
          </div>
          <p className="section-copy max-w-xl">
            My recent work centers on HR and payroll systems, performance
            optimization, backend services, and production-ready internal tools.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 rounded-[34px] p-4 sm:p-6 md:p-8"
          style={{
            border: "1px solid var(--line)",
            background: "var(--surface)",
            boxShadow: "var(--shadow)",
          }}
        >
          <div className="grid gap-6 sm:gap-8 xl:grid-cols-[240px_1fr]">
            <div className="rounded-[28px] border p-5" style={{ borderColor: "var(--line)", background: "var(--surface-strong)" }}>
              <p className="text-sm uppercase tracking-[0.25em]" style={{ color: "var(--muted)" }}>
                Duration
              </p>
              <p className="mt-3 font-['Space_Grotesk'] text-2xl font-bold" style={{ color: "var(--text)" }}>
                2023 - Present
              </p>
              <p className="mt-4 text-sm leading-7" style={{ color: "var(--muted)" }}>
                Building and improving enterprise HR and payroll systems in a
                production environment.
              </p>
            </div>

            <div className="relative pl-6 sm:pl-8 md:pl-10">
              <div
                className="absolute bottom-0 left-1.5 top-0 w-px sm:left-2"
                style={{ background: "linear-gradient(180deg, rgba(249,115,22,0.9), rgba(14,165,233,0.45))" }}
              />

              <div className="relative">
                <div className="absolute left-[-1.38rem] top-2 h-4 w-4 rounded-full border-4 border-white shadow-lg sm:left-[-1.85rem] md:left-[-2.35rem]" style={{ background: "var(--accent)" }} />

                <div className="rounded-[28px] border p-6 md:p-7" style={{ borderColor: "var(--line)", background: "var(--surface-strong)" }}>
                  <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div>
                      <p className="text-sm uppercase tracking-[0.25em]" style={{ color: "var(--muted)" }}>
                        Company
                      </p>
                      <h3 className="mt-2 font-['Space_Grotesk'] text-2xl font-bold" style={{ color: "var(--text)" }}>
                        Jeonsoft Corporation
                      </h3>
                    </div>
                    <div
                      className="w-fit rounded-full border px-4 py-2 text-sm font-semibold"
                      style={{
                        background: accentStyles.badgeBackground,
                        borderColor: accentStyles.badgeBorder,
                        color: accentStyles.badgeText,
                      }}
                    >
                      Software Developer III
                    </div>
                  </div>

                  <p className="mt-6 text-base leading-8" style={{ color: "var(--muted)" }}>
                    I contribute to enterprise software focused on HR and payroll,
                    with hands-on work across backend services, internal tooling,
                    frontend features, data-heavy reports, and production
                    performance improvements.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em]"
                        style={{
                          background: accentStyles.badgeBackground,
                          borderColor: accentStyles.badgeBorder,
                          color: accentStyles.badgeText,
                        }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 grid gap-4">
                    {responsibilities.map((item, index) => (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.45, delay: index * 0.06 }}
                        viewport={{ once: true }}
                        className="flex gap-4 rounded-[22px] border p-4"
                        style={{
                          borderColor: "var(--line)",
                          background: accentStyles.cardBackground,
                        }}
                      >
                        <div
                          className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                          style={{
                            background: accentStyles.checkBackground,
                            color: accentStyles.checkText,
                          }}
                        >
                          <i className="fa-solid fa-check" />
                        </div>
                        <p className="text-[15px] leading-7" style={{ color: "var(--text)" }}>
                          {item}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
