import { useContext } from "react";
import { ToggleContext } from "../Hooks/ThemeContext";

const email = "riejanevangelista1620@gmail.com";
const socialLinks = [
  { name: "GitHub", icon: "fa-brands fa-github", url: "https://github.com/RieEvans", description: "Explore my code" },
  { name: "LinkedIn", icon: "fa-brands fa-linkedin", url: "https://www.linkedin.com/in/riejan-evangelista-cpe-b111b0247/", description: "Connect professionally" },
];

export const Contact = () => {
  const { isToggle } = useContext(ToggleContext);
  const muted = isToggle ? "text-slate-300" : "text-slate-600";
  const border = isToggle ? "border-slate-700" : "border-slate-200";
  const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500";

  return (
    <section id="contact" aria-labelledby="contact-heading" className={`${isToggle ? "bg-slate-900 text-white" : "bg-slate-50 text-slate-900"} relative py-20 md:py-24`}>
      <div className="mx-auto w-[90%] max-w-6xl">
        <h2 id="contact-heading" className="text-sm font-bold uppercase tracking-widest text-blue-500">Contact</h2>
        <div className="mt-4 grid gap-10 xl:grid-cols-[1.3fr_1fr] xl:gap-16">
          <div>
            <a href={`mailto:${email}`} className={`${focus} inline-flex items-center gap-3 rounded-lg bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700`}>
              <i aria-hidden="true" className="fa-regular fa-envelope" /> Send an email <span aria-hidden="true">↗</span>
            </a>
            <a href={`mailto:${email}`} className={`${focus} mt-4 block w-fit max-w-full break-all rounded text-sm underline decoration-blue-400/50 underline-offset-4 transition-colors hover:text-blue-500 ${muted}`}>{email}</a>
            <div className={`mt-8 flex items-start gap-3 border-t pt-6 ${border}`}>
              <i aria-hidden="true" className="fa-solid fa-location-dot mt-1 text-blue-500" />
              <div>
                <p className={`text-xs ${muted}`}>Based in</p>
                <p className="mt-1 text-sm font-medium">Rodriguez, Rizal, Philippines</p>
              </div>
            </div>
          </div>

          <div className={`self-start rounded-2xl border p-6 md:p-8 ${border} ${isToggle ? "bg-slate-800" : "bg-white"}`}>
            <h3 className="text-lg font-bold">Elsewhere on the web</h3>
            <p className={`mt-2 text-sm leading-6 ${muted}`}>A closer look at my work and experience.</p>
            <div className="mt-6 space-y-3">
              {socialLinks.map((social) => (
                <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" className={`${focus} group flex items-center gap-4 rounded-xl border p-4 transition-colors ${border} ${isToggle ? "hover:border-blue-400 hover:bg-slate-900" : "hover:border-blue-300 hover:bg-blue-50"}`}>
                  <i aria-hidden="true" className={`${social.icon} text-2xl text-blue-500`} />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold">{social.name}</p>
                    <p className={`mt-1 text-xs ${muted}`}>{social.description}</p>
                  </div>
                  <span aria-hidden="true" className="text-blue-500">↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
