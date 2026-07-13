import React from "react";
import { motion } from "framer-motion";

const highlights = [
  "3 years of experience building HR and payroll management systems",
  "Performance improvements in report generation, SQL queries, and large-scale exports",
  "Code reviews, mentoring, and cross-functional work with QA, Support, and Project Managers",
];

export const About = () => {
  return (
    <section id="about" className="section-shell">
      <div className="section-container">
        <div className="grid items-center gap-10 xl:grid-cols-[0.85fr_1.15fr]">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -left-6 top-10 h-28 w-28 rounded-full bg-amber-300/40 blur-3xl" />
            <div className="absolute -right-6 bottom-8 h-32 w-32 rounded-full bg-sky-300/30 blur-3xl" />
            <div className="glass-panel relative overflow-hidden rounded-[36px] p-5 md:p-6">
              <div className="absolute inset-x-10 top-6 h-24 rounded-full bg-gradient-to-r from-emerald-300/30 via-sky-300/20 to-amber-300/30 blur-3xl" />
              <div
                className="relative rounded-[30px] border p-3 md:p-4"
                style={{
                  borderColor: "var(--line)",
                  background: "var(--surface-strong)",
                }}
              >
                <img
                  src="/images/about-workspace.svg"
                  alt="Abstract software development workspace illustration"
                  className="h-[420px] w-full rounded-[24px] object-cover md:h-[520px]"
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="section-label">About me</div>
            <h2 className="section-title max-w-2xl">
              I build business-critical software that balances performance,
              usability, and maintainability.
            </h2>
            <p className="section-copy mt-6 max-w-2xl">
              I currently work as a Software Developer III at Jeonsoft
              Corporation, where I help build and improve HR and payroll
              systems used in production environments. My work includes frontend
              development with JavaScript and Webix, backend services in Ruby on
              Rails and Node.js, and performance tuning for complex reporting
              workflows.
            </p>
            <p className="section-copy mt-4 max-w-2xl">
              I enjoy solving performance bottlenecks, improving stability on
              data-heavy features, and shaping interfaces that feel clearer and
              easier to use for real users. I also support teammates through
              code reviews and day-to-day technical guidance.
            </p>

            <div className="mt-8 grid gap-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass-panel flex items-start gap-4 rounded-[24px] p-5"
                >
                  <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-full bg-orange-500 text-white">
                    <i className="fa-solid fa-check" />
                  </div>
                  <p className="text-base font-medium leading-7" style={{ color: "var(--text)" }}>
                    {item}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
