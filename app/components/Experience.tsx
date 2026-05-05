import SectionLabel from "./SectionLabel";

const experiences = [
  {
    company: "Berelvant",
    role: "Full Stack Developer",
    period: "Jul 2024 – Present",
    location: "Remote",
    current: true,
    highlights: [
      "Developed an AI-powered resume optimization platform with 2,000+ active users, improving resume effectiveness by up to 85%.",
      "Led frontend development with Vite.js, React.js, and Tailwind CSS; backend with Supabase (PostgreSQL).",
      "Integrated Google OAuth and automated resume analysis using OpenAI via Make.com and n8n.",
      "Built and integrated Stripe and MercadoPago payment gateways.",
    ],
    tech: ["React.js", "Vite.js", "Tailwind CSS", "Supabase", "OpenAI", "Stripe", "MercadoPago"],
  },
  {
    company: "Formula",
    role: "Full Stack Developer Jr.",
    period: "Sep 2023 – Jul 2024",
    location: "Remote",
    current: false,
    highlights: [
      "Built a Next.js CRM for real estate lead management with GraphQL, Keycloak, Tailwind CSS, and shadcn.",
      "Created a reusable React.js icon library published as an internal project dependency.",
      "Developed a full-stack WhatsApp-to-ticket chat service using Bun, Astro, HTMX, ElysiaJS, and Drizzle ORM.",
    ],
    tech: ["Next.js", "GraphQL", "Tailwind CSS", "shadcn", "Astro", "HTMX", "Bun", "Drizzle ORM"],
  },
  {
    company: "Geor",
    role: "Frontend Developer Intern",
    period: "Mar 2023 – Aug 2023",
    location: "Remote",
    current: false,
    highlights: [
      "Designed and built a mobile inbox application using AngularJS, Ionic Framework, and Figma.",
      "Implemented and debugged UI features, APIs, and TypeScript components.",
      "Collaborated in cross-functional teams following SCRUM methodology with Jira.",
      "Consumed REST APIs to display dynamic data in mobile app views.",
    ],
    tech: ["AngularJS", "Ionic", "TypeScript", "Figma", "REST APIs", "SCRUM"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionLabel label="Experience" />
        <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-16 leading-tight">
          Where I&apos;ve <span className="text-violet-400">worked</span>
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 top-2 bottom-0 w-px bg-gradient-to-b from-violet-500 via-zinc-700 to-transparent hidden sm:block" />

          <div className="flex flex-col gap-10">
            {experiences.map((exp, i) => (
              <div key={i} className="relative sm:pl-10">
                {/* Timeline dot */}
                <div
                  className={`absolute left-[-4px] top-6 hidden sm:block w-[9px] h-[9px] rounded-full border-2 transition-colors ${
                    exp.current
                      ? "bg-violet-500 border-violet-400 shadow-[0_0_8px_rgba(139,92,246,0.6)]"
                      : "bg-zinc-950 border-zinc-600"
                  }`}
                />

                <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-all duration-300">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="text-base font-semibold text-white">
                          {exp.role}
                        </h3>
                        {exp.current && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-400 border border-violet-500/25 font-medium">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-violet-400 text-sm font-medium">
                        {exp.company}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-zinc-400 text-sm">{exp.period}</p>
                      <p className="text-zinc-600 text-xs">{exp.location}</p>
                    </div>
                  </div>

                  <ul className="space-y-2.5 mb-5">
                    {exp.highlights.map((h, j) => (
                      <li
                        key={j}
                        className="flex gap-3 text-sm text-zinc-400 leading-relaxed"
                      >
                        <span className="text-violet-500 mt-0.5 shrink-0 text-xs">
                          ▸
                        </span>
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2.5 py-1 rounded-md bg-zinc-800 text-zinc-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
