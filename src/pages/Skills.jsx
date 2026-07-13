import React from "react";
import { motion } from "framer-motion";

const skillGroups = [
  {
    title: "Core stack",
    items: [
      { name: "JavaScript", icon: "/images/js.png" },
      { name: "Node.js", icon: "/images/node_js_logo.png" },
      { name: "Ruby on Rails", icon: "/images/ruby_logo.png" },
    ],
  },
  {
    title: "Infrastructure and database",
    items: [
      { name: "Docker", icon: "/images/docker_logo.png" },
      { name: "Microsoft SQL Server", icon: "/images/mySQL.png" },
    ],
  },
];

export const Skills = () => {
  return (
    <section id="skills" className="section-shell">
      <div className="section-container">
        <div className="section-label">Skills</div>
        <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="section-title max-w-2xl">
              My current stack is focused on backend delivery, enterprise
              systems, and data-heavy application work.
            </h2>
            <p className="section-copy mt-6 max-w-xl">
              These are the technologies I actively use now in my professional
              work and the ones I want the portfolio to emphasize.
            </p>
          </div>

          <div className="grid gap-5">
            {skillGroups.map((group, groupIndex) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: groupIndex * 0.08 }}
                viewport={{ once: true }}
                className="glass-panel rounded-[28px] p-5 md:p-6"
              >
                <div className="mb-4 flex items-center justify-between">
                  <h3
                    className="font-['Space_Grotesk'] text-xl font-bold"
                    style={{ color: "var(--text)" }}
                  >
                    {group.title}
                  </h3>
                  <span className="text-sm" style={{ color: "var(--muted)" }}>
                    {group.items.length} tools
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="rounded-[22px] border p-4 transition duration-300 hover:-translate-y-1"
                      style={{
                        borderColor: "var(--line)",
                        background: "var(--surface-strong)",
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <img src={item.icon} alt={item.name} className="h-11 w-11 object-contain" />
                        <div>
                          <p className="font-semibold" style={{ color: "var(--text)" }}>
                            {item.name}
                          </p>
                          <p className="text-sm" style={{ color: "var(--muted)" }}>
                            Current professional stack
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
