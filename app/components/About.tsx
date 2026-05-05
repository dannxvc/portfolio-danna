import SectionLabel from "./SectionLabel";

const stats = [
  { value: "2+", label: "Years Experience" },
  { value: "2K+", label: "Users Reached" },
  { value: "C1", label: "English Level" },
];

export default function About() {
  return (
    <section id="about" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionLabel label="About me" />
        <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-16 leading-tight">
          Passionate about building{" "}
          <span className="text-violet-400">great things</span>
        </h2>

        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Avatar */}
          <div className="relative flex justify-center lg:justify-start">
            <div className="relative w-72 h-72">
              <div className="w-full h-full rounded-3xl bg-gradient-to-br from-violet-600/25 via-violet-900/10 to-zinc-900 border border-zinc-800 flex items-center justify-center">
                <span className="text-7xl font-bold text-violet-400/40 select-none font-mono">
                  DV
                </span>
              </div>
              <div className="absolute -bottom-3 -right-3 w-32 h-32 border-r-2 border-b-2 border-violet-500/25 rounded-br-3xl" />
              <div className="absolute -top-3 -left-3 w-32 h-32 border-l-2 border-t-2 border-violet-500/25 rounded-tl-3xl" />
              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 px-3 py-1.5 rounded-full bg-violet-500/20 border border-violet-500/30 text-violet-300 text-xs font-medium backdrop-blur-sm">
                Open to work ✦
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-zinc-400 leading-8 mb-5 text-sm md:text-base">
              I&apos;m a Frontend Developer with a strong foundation in UI/UX design
              principles, accessibility, and mobile-first development. I love
              turning complex problems into clean, intuitive interfaces using
              tools like{" "}
              <span className="text-zinc-200">Figma</span>,{" "}
              <span className="text-zinc-200">React</span>, and{" "}
              <span className="text-zinc-200">Tailwind CSS</span>.
            </p>
            <p className="text-zinc-400 leading-8 mb-10 text-sm md:text-base">
              Bilingual in English and Spanish, I thrive in collaborative
              cross-functional teams. Outside of coding, I share what I learn
              through tech-focused content on TikTok and Instagram — because
              knowledge is better when shared.
            </p>

            <div className="grid grid-cols-3 gap-3 mb-8">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-violet-500/30 transition-colors text-center"
                >
                  <p className="text-3xl font-bold text-violet-400">{s.value}</p>
                  <p className="text-xs text-zinc-500 mt-1 leading-tight">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex gap-5">
              <a
                href="https://github.com/dannxvc"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-zinc-500 hover:text-violet-400 transition-colors duration-200"
              >
                GitHub ↗
              </a>
              <a
                href="https://linkedin.com/in/dannxvc"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-zinc-500 hover:text-violet-400 transition-colors duration-200"
              >
                LinkedIn ↗
              </a>
              <a
                href="mailto:dannavila.1809@gmail.com"
                className="text-sm text-zinc-500 hover:text-violet-400 transition-colors duration-200"
              >
                Email ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
