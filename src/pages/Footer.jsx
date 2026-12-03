import { useContext } from "react";
import { ToggleContext } from "../Hooks/ThemeContext";

export const Footer = () => {
  const { isToggle } = useContext(ToggleContext);
  return (
    <footer className={`border-t pt-8 pb-[calc(8vh+2rem)] xl:pb-8 ${isToggle ? "border-slate-800 bg-slate-900 text-slate-300" : "border-slate-200 bg-slate-50 text-slate-600"}`}>
      <div className="mx-auto flex w-[90%] max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <a href="#home" className={`rounded text-base font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500 ${isToggle ? "text-white" : "text-slate-900"}`}>
            Riejan Evangelista<span className="text-blue-500">.</span>
          </a>
          <p className="mt-2 text-xs leading-6">Full Stack Developer</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <p className="text-xs leading-6">&copy; {new Date().getFullYear()} Riejan Evangelista. Designed & built by me.</p>
          <a href="#home" className="inline-flex min-h-[44px] items-center gap-2 rounded text-xs font-semibold text-blue-500 transition-colors hover:text-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
