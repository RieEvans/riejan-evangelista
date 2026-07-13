import React from "react";
import { motion } from "framer-motion";

const contactCards = [
  {
    title: "Location",
    value: "Rodriguez, Rizal, Philippines",
    icon: "fa-location-dot",
    link: null,
  },
  {
    title: "Email",
    value: "riejanevangelista1620@gmail.com",
    icon: "fa-envelope",
    link: "mailto:riejanevangelista1620@gmail.com",
  },
  {
    title: "Phone",
    value: "0921 744 6017",
    icon: "fa-phone",
    link: "tel:09217446017",
  },
];

export const Contact = () => {
  return (
    <section id="contact" className="section-shell pb-20">
      <div className="section-container">
        <div className="glass-panel relative overflow-hidden rounded-[36px] p-6 md:p-10">
          <div className="absolute -right-12 top-0 h-40 w-40 rounded-full bg-sky-300/25 blur-3xl" />
          <div className="absolute -left-8 bottom-0 h-40 w-40 rounded-full bg-orange-300/25 blur-3xl" />

          <div className="relative grid gap-10 xl:grid-cols-[1fr_0.9fr]">
            <div>
              <div className="section-label">Contact</div>
              <h2
                className="section-title max-w-2xl"
                style={{ fontSize: "clamp(1.6rem, 1.2rem + 2.2vw, 3rem)" }}
              >
                Let&apos;s build something clean, responsive, and memorable.
              </h2>
              <p className="section-copy mt-6 max-w-xl">
                If you have an opportunity, collaboration, or freelance idea in
                mind, I&apos;d be glad to connect and talk through it.
              </p>

              <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
                <a
                  href="mailto:riejanevangelista1620@gmail.com"
                  className="glow-button w-full sm:w-auto"
                >
                  <i className="fa-solid fa-paper-plane mr-2" />
                  Email me
                </a>
                <a
                  href="https://github.com/RieEvans"
                  target="_blank"
                  rel="noreferrer"
                  className="ghost-button w-full sm:w-auto"
                >
                  <i className="fa-brands fa-github mr-2" />
                  Follow on GitHub
                </a>
              </div>
            </div>

            <div className="grid gap-4">
              {contactCards.map((item, index) => {
                const content = (
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    viewport={{ once: true }}
                    className="rounded-[26px] border p-5"
                    style={{
                      borderColor: "var(--line)",
                      background: "var(--surface-strong)",
                    }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-white">
                        <i className={`fa-solid ${item.icon}`} />
                      </div>
                      <div className="min-w-0">
                        <p
                          className="text-sm uppercase tracking-[0.2em]"
                          style={{ color: "var(--muted)" }}
                        >
                          {item.title}
                        </p>
                        <p
                          className="fluid-contact-value mt-2 font-semibold"
                          style={{ color: "var(--text)" }}
                        >
                          {item.value}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );

                if (!item.link) {
                  return <div key={item.title}>{content}</div>;
                }

                return (
                  <a key={item.title} href={item.link}>
                    {content}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
