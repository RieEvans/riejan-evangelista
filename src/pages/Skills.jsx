import { useContext } from "react";
import { ToggleContext } from "../Hooks/ThemeContext";

const development = [
  { name: "AWS", category: "Cloud (Fundamentals)", description: "Foundational knowledge of cloud services and application hosting.", icon: "fa-brands fa-aws", color: "text-amber-600" },
  { name: "JavaScript", category: "Language", description: "Interactive interfaces and application logic.", image: "/images/javascript.svg" },
  { name: "React", category: "Frontend", description: "Reusable components and responsive user experiences.", image: "/images/react.svg" },
  { name: "Ruby on Rails", category: "Backend", description: "Web applications, backend logic, and APIs.", icon: "fa-solid fa-gem", color: "text-red-500" },
  { name: "Node.js", category: "Backend", description: "Server-side services and API development.", icon: "fa-brands fa-node-js", color: "text-green-600" },
  { name: "SQL Server", category: "Database", description: "Database management, SQL queries, and data relationships.", icon: "fa-solid fa-database", color: "text-blue-500" },
  { name: "Docker", category: "Infrastructure", description: "Containerized applications and consistent development environments.", icon: "fa-brands fa-docker", color: "text-sky-500" },
];

const aiSkills = [
  { name: "n8n", icon: "fa-solid fa-diagram-project", description: "Exploring workflow automation by connecting apps, APIs, and repetitive tasks." },
  { name: "AI-assisted development", icon: "fa-solid fa-code", description: "Using AI to support coding, debugging, and code review." },
  { name: "Agentic AI workflows", icon: "fa-solid fa-diagram-project", description: "Coordinating development tasks with AI agents and connected tools." },
  { name: "Workflow automation", icon: "fa-solid fa-gears", description: "Automating repetitive tasks to make everyday processes more efficient." },
];

export const Skills = () => {
  const { isToggle } = useContext(ToggleContext);
  const muted = isToggle ? "text-slate-300" : "text-slate-600";
  const border = isToggle ? "border-slate-700" : "border-slate-200";

  return (
    <section id="skills" aria-labelledby="skills-heading" className={`${isToggle ? "bg-slate-800 text-white" : "bg-white text-slate-900"} relative py-20 md:py-24`}>
      <div className="mx-auto w-[90%] max-w-6xl">
        <p className="text-sm font-bold uppercase tracking-widest text-blue-500">Skills & tools</p>
        <h2 id="skills-heading" className="mt-4 text-3xl font-bold md:text-4xl">The tools behind the work.</h2>
        <p className={`mt-4 max-w-xl text-sm leading-7 ${muted}`}>Building across the stack, with AI and automation to make the process better.</p>

        <div className="mt-10">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xl font-bold">Development</h3>
            <p className={`text-xs ${muted}`}>From interface to infrastructure</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {development.map((skill) => (
              <article key={skill.name} className={`rounded-xl border p-6 ${border} ${isToggle ? "bg-slate-900/40" : "bg-slate-50"}`}>
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white">
                    {skill.image ? <img src={skill.image} alt="" width="28" height="28" loading="lazy" className="h-7 w-7 object-contain" /> : <i aria-hidden="true" className={`${skill.icon} ${skill.color} text-2xl`} />}
                  </div>
                  <div>
                    <p className={`text-xs ${muted}`}>{skill.category}</p>
                    <h4 className="mt-1 font-bold">{skill.name}</h4>
                  </div>
                </div>
                <p className={`mt-4 text-sm leading-6 ${muted}`}>{skill.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className={`mt-10 rounded-2xl border p-6 md:p-8 ${isToggle ? "border-blue-400/30 bg-slate-900/50" : "border-blue-100 bg-blue-50/60"}`}>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold">AI & automation</h3>
              <p className={`mt-2 max-w-xl text-sm leading-6 ${muted}`}>Part of how I work: less repetition, more room to solve problems.</p>
            </div>
            <span className={`rounded-full border px-3 py-1.5 font-mono text-xs ${isToggle ? "border-blue-400/30 text-blue-300" : "border-blue-200 text-blue-700"}`}>Explore → Build → Improve</span>
          </div>
          <div className="mt-7 grid gap-6 xl:grid-cols-3">
            {aiSkills.map((skill) => (
              <article key={skill.name} className={`border-t pt-5 ${isToggle ? "border-slate-700" : "border-blue-200"}`}>
                <i aria-hidden="true" className={`${skill.icon} text-lg text-blue-500`} />
                <h4 className="mt-3 text-sm font-bold">{skill.name}</h4>
                <p className={`mt-2 text-sm leading-6 ${muted}`}>{skill.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
