import SectionLabel from "./SectionLabel";

const categories = [
  {
    name: "Frontend",
    icon: "⬡",
    skills: [
      "React.JS",
      "Next.JS",
      "AngularJS",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "CSS Modules",
    ],
  },
  {
    name: "Tools & Design",
    icon: "◈",
    skills: [
      "Figma",
      "Git & GitHub",
      "Webpack",
      "Vite",
      "REST APIs",
      "GraphQL",
      "SCRUM / Jira",
    ],
  },
  {
    name: "Backend & Database",
    icon: "◉",
    skills: [
      "Supabase",
      "PostgreSQL",
      "Drizzle ORM",
      "SQLite",
      "ElysiaJS",
      "Bun",
      "Astro",
      "HTMX",
    ],
  },
  {
    name: "Integrations & APIs",
    icon: "◎",
    skills: [
      "Stripe",
      "MercadoPago",
      "Google OAuth",
      "OpenAI API",
      "Make.com",
      "n8n",
      "Ionic Framework",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-6 relative">
      {/* Background accent */}
      <div className="absolute inset-0 bg-zinc-900/30 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <SectionLabel label="Skills" />
        <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-16 leading-tight">
          My <span className="text-violet-400">tech stack</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-5">
          {categories.map((cat) => (
            <div
              key={cat.name}
              className="group p-6 rounded-2xl bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 transition-all duration-300"
            >
              <div className="flex items-center gap-2 mb-5">
                <span className="text-violet-400 text-lg">{cat.icon}</span>
                <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-widest">
                  {cat.name}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-sm rounded-lg bg-zinc-800 text-zinc-300 hover:bg-violet-500/15 hover:text-violet-300 transition-colors duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Soft skills */}
        <div className="mt-5 p-6 rounded-2xl bg-gradient-to-r from-violet-950/40 to-zinc-900/80 border border-violet-800/20">
          <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-4">
            Soft Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {[
              "Communication",
              "Teamwork",
              "Critical Thinking",
              "Self-learning",
              "Leadership",
              "Bilingual (EN / ES)",
            ].map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 text-sm rounded-lg bg-violet-500/10 text-violet-300 border border-violet-500/20"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
