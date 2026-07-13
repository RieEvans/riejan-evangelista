import React, { useContext } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ToggleContext } from "../Hooks/ThemeContext";

const navItems = [
  { href: "#home", label: "Home", icon: "fa-house" },
  { href: "#about", label: "About", icon: "fa-user" },
  { href: "#experience", label: "Experience", icon: "fa-briefcase" },
  { href: "#skills", label: "Skills", icon: "fa-layer-group" },
  { href: "#contact", label: "Contact", icon: "fa-paper-plane" },
];

export const Header = () => {
  const { isToggle, setToggle } = useContext(ToggleContext);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  const shellBackground = isToggle
    ? "rgba(9, 17, 31, 0.88)"
    : "rgba(255, 255, 255, 0.78)";
  const shellText = isToggle ? "#f8fafc" : "#0f172a";
  const shellMuted = isToggle ? "#cbd5e1" : "#475569";
  const hoverBackground = isToggle ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.82)";

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-amber-400 via-rose-500 to-sky-500"
      />

      <header className="fixed inset-x-0 top-0 z-[60] px-3 py-3 min-[430px]:px-4 min-[430px]:py-4 md:px-6">
        <div
          className="mx-auto flex w-full max-w-6xl flex-col gap-2 rounded-[24px] px-3 py-3 shadow-[0_18px_60px_rgba(15,23,42,0.12)] backdrop-blur-xl transition duration-500 min-[430px]:gap-3 min-[430px]:rounded-[28px] min-[430px]:px-4 md:flex-row md:items-center md:justify-between md:rounded-full"
          style={{
            border: "1px solid var(--line)",
            background: shellBackground,
          }}
        >
          <div className="flex items-center justify-between gap-3">
            <a
              href="#home"
              className="font-['Space_Grotesk'] text-xs font-semibold uppercase tracking-[0.24em] min-[430px]:text-sm min-[430px]:tracking-[0.32em]"
              style={{ color: shellText }}
            >
              Riejan
            </a>

            <button
              type="button"
              onClick={setToggle}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition duration-300 hover:-translate-y-0.5 hover:shadow-lg min-[430px]:h-11 min-[430px]:w-11"
              style={{
                border: "1px solid var(--line)",
                background: "var(--surface-strong)",
                color: isToggle ? "#fbbf24" : shellText,
              }}
              aria-label="Toggle theme"
            >
              <i className={`fa-solid ${isToggle ? "fa-sun" : "fa-moon"}`} />
            </button>
          </div>

          <nav className="hidden items-center gap-2 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition duration-300 hover:bg-white/80"
                style={{ color: shellMuted }}
                onMouseEnter={(event) => {
                  event.currentTarget.style.background = hoverBackground;
                  event.currentTarget.style.color = shellText;
                }}
                onMouseLeave={(event) => {
                  event.currentTarget.style.background = "transparent";
                  event.currentTarget.style.color = shellMuted;
                }}
              >
                <i
                  className={`fa-solid ${item.icon} text-[12px] transition duration-300 group-hover:scale-110`}
                />
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

        </div>
      </header>

      <nav
        className="fixed inset-x-3 bottom-3 z-[65] grid grid-cols-5 gap-1.5 rounded-[24px] p-2 shadow-[0_18px_60px_rgba(15,23,42,0.18)] backdrop-blur-xl min-[430px]:inset-x-4 min-[430px]:bottom-4 min-[430px]:gap-2 min-[430px]:rounded-[28px] md:hidden"
        style={{
          border: "1px solid var(--line)",
          background: shellBackground,
        }}
      >
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="flex min-h-[42px] flex-col items-center justify-center rounded-2xl px-1 py-2 text-[10px] font-medium transition duration-300 min-[430px]:min-h-[52px] min-[430px]:text-[11px]"
            style={{
              color: shellMuted,
              background: isToggle ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.58)",
            }}
            aria-label={item.label}
          >
            <i className={`fa-solid ${item.icon} text-sm`} />
            <span className="mt-1 hidden leading-none min-[430px]:inline">{item.label}</span>
          </a>
        ))}
      </nav>
    </>
  );
};
