import { useContext, useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { ToggleContext } from "../Hooks/ThemeContext";

const earlierProjects = [
  {
    name: "Wayfarer",
    category: "Travel & booking",
    description: "A travel landing page for discovering destinations and places to stay.",
    image: "/images/proj1.png",
    code: "https://github.com/RieEvans/Wayfarer",
    demo: "https://wayfarer-beta.vercel.app/",
  },
  {
    name: "Cartimar",
    category: "E-commerce",
    description: "An online storefront with product browsing and an interactive shopping cart.",
    image: "/images/proj3.png",
    code: "https://github.com/RieEvans/Cartimar",
    demo: "https://cartimar.vercel.app/",
  },
  {
    name: "Todo App",
    category: "Productivity",
    description: "A simple task manager that keeps your to-do list saved in local storage.",
    image: "/images/proj2.png",
    code: "https://github.com/RieEvans/TodoApp",
    demo: "https://todo-app-five-opal.vercel.app/",
  },
];

const repository = "https://github.com/RieEvans/sqlserver-dynamic-mcp";
const linkStyle = "inline-flex items-center gap-2 rounded-md font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500";

const commands = ["$listalldatabases", "$usedb PortfolioDB -v 2022", "List all tables in the selected database."];

const CommandPreview = () => {
  const panel = useRef(null);
  const visible = useInView(panel);
  const reducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [typing, setTyping] = useState({ command: 0, characters: 0 });
  const current = commands[typing.command];

  useEffect(() => {
    if (!visible || reducedMotion || paused) return;
    const complete = typing.characters === current.length;
    const timer = setTimeout(() => {
      setTyping(complete
        ? { command: (typing.command + 1) % commands.length, characters: 0 }
        : { ...typing, characters: typing.characters + 1 });
    }, complete ? 2200 : 80);
    return () => clearTimeout(timer);
  }, [visible, reducedMotion, paused, typing, current]);

  return (
    <div ref={panel}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-xs opacity-70">AI assistant - Command preview</p>
        {!reducedMotion && <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Resume command animation" : "Pause command animation"} className="rounded px-2 py-1 text-xs opacity-70 hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500">{paused ? "Resume" : "Pause"}</button>}
      </div>
      <span className="sr-only">Example commands: list all databases, then select PortfolioDB on SQL Server 2022, then list its tables. This is an illustrative preview.</span>
      <div aria-hidden="true" className="mt-3 min-h-[3rem] break-all font-mono text-sm leading-6">
        {reducedMotion ? commands.slice(0, 2).map((command) => <p key={command}>{command}</p>) : current.slice(0, typing.characters)}
        {!reducedMotion && <span className="ml-0.5 inline-block h-4 w-1.5 bg-blue-500 align-middle" />}
      </div>
    </div>
  );
};

export const Projects = () => {
  const { isToggle } = useContext(ToggleContext);
  const muted = isToggle ? "text-slate-400" : "text-slate-600";
  const surface = isToggle ? "border-slate-700 bg-slate-800" : "border-slate-200 bg-white";
  const tag = isToggle ? "bg-slate-700 text-slate-200" : "bg-slate-100 text-slate-600";

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className={`${isToggle ? "bg-slate-900 text-white" : "bg-slate-50 text-slate-900"} relative py-20 md:py-24`}
    >
      <div className="mx-auto w-[90%] max-w-6xl">
        <p className="text-sm font-bold uppercase tracking-widest text-blue-500">Projects</p>
        <h2 id="projects-heading" className="mt-4 text-3xl font-bold md:text-4xl">What I&apos;ve been building.</h2>
        <p className={`mt-4 max-w-xl text-sm leading-7 ${muted}`}>
          From web interfaces to tools that connect AI with real data.
        </p>

        <article className={`mt-10 overflow-hidden rounded-2xl border ${surface}`}>
          <div className="grid xl:grid-cols-2">
            <div className="p-6 md:p-10">
              <span className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-500">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-500" aria-hidden="true" />
                Latest project
              </span>
              <p className={`mt-6 text-xs uppercase tracking-widest ${muted}`}>Developer tools / AI integration</p>
              <h3 className="mt-3 break-words text-2xl font-bold md:text-3xl">SQL Server Dynamic MCP</h3>
              <p className={`mt-4 text-sm leading-7 ${muted}`}>
                Connects Codex to SQL Server 2019 and 2022 through MCP to discover databases, explore tables, and run SELECT queries.
              </p>
              <p className={`mt-3 text-sm leading-7 ${muted}`}>
                <strong className={isToggle ? "text-slate-200" : "text-slate-800"}>Purpose: </strong>
                Help AI assistants debug data issues, analyze database architecture, and trace data relationships without manually sharing SQL snippets.
              </p>
              <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2">
                {["MCP", "SQL Server", "Node.js"].map((technology) => (
                  <li key={technology} className={`rounded-md px-3 py-1.5 text-xs ${tag}`}>{technology}</li>
                ))}
              </ul>
              <a href={repository} target="_blank" rel="noopener noreferrer" className={`${linkStyle} mt-8 bg-blue-600 px-5 py-3 text-sm text-white transition-colors hover:bg-blue-700`}>
                <i aria-hidden="true" className="fa-brands fa-github" /> View repository
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className={`${isToggle ? "bg-slate-950/50" : "bg-blue-50/70"} relative flex flex-col justify-center px-6 pt-10 pb-20 md:px-10`}>
              <p className={`mb-6 font-mono text-xs uppercase tracking-widest ${muted}`}>From conversation to database</p>
              <div className={`rounded-xl border p-5 ${surface}`}>
                <CommandPreview />
              </div>
              <div className="flex h-12 items-center justify-center text-blue-500" aria-hidden="true">↓</div>
              <div className="rounded-xl border border-blue-500 bg-blue-600 p-5 text-white">
                <p className="font-mono text-xs text-blue-100">Model Context Protocol</p>
                <p className="mt-2 text-sm font-semibold">sqlserver-dynamic-mcp</p>
              </div>
              <time dateTime="2026-12" className={`absolute bottom-6 right-6 text-xs font-medium md:right-10 ${muted}`}>December 2026</time>

            </div>
          </div>
        </article>

        <div className="mb-5 mt-12 flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-xl font-bold">Earlier web projects</h3>
          <p className={`text-xs ${muted}`}>Built with React & Tailwind CSS</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {earlierProjects.map((project) => (
            <article key={project.name} className={`flex min-w-0 flex-col overflow-hidden rounded-xl border ${surface}`}>
              <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name} live demo`} className="block overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 focus-visible:outline-offset-[-4px]">
                <img src={project.image} alt={`${project.name} website preview`} loading="lazy" className="aspect-video w-full object-cover object-top transition-transform duration-300 hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none" />
              </a>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-medium text-blue-500">{project.category}</p>
                <h4 className="mt-2 text-xl font-bold">{project.name}</h4>
                <p className={`mb-6 mt-3 text-sm leading-6 ${muted}`}>{project.description}</p>
                <div className={`mt-auto flex flex-wrap gap-5 border-t pt-4 text-sm ${isToggle ? "border-slate-700" : "border-slate-100"}`}>
                  <a className={`${linkStyle} hover:text-blue-500`} href={project.code} target="_blank" rel="noopener noreferrer"><i aria-hidden="true" className="fa-brands fa-github" /> Code</a>
                  <a className={`${linkStyle} hover:text-blue-500`} href={project.demo} target="_blank" rel="noopener noreferrer">Live demo <span aria-hidden="true">↗</span></a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

