import React from "react";

export const Footer = () => {
  return (
    <footer className="px-4 pb-8 md:px-6">
      <div
        className="section-container rounded-[28px] border px-6 py-6 text-center"
        style={{
          borderColor: "var(--line)",
          background: "var(--surface)",
        }}
      >
        <p className="text-sm uppercase tracking-[0.25em]" style={{ color: "var(--muted)" }}>
          Portfolio
        </p>
        <p
          className="mt-3 font-['Space_Grotesk'] text-xl font-semibold"
          style={{ color: "var(--text)" }}
        >
          Designed and built by Riejan Evangelista
        </p>
      </div>
    </footer>
  );
};
