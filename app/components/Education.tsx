import SectionLabel from "./SectionLabel";

export default function Education() {
  return (
    <section id="education" className="py-28 px-6 relative">
      <div className="absolute inset-0 bg-zinc-900/30 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <SectionLabel label="Education" />
        <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-16 leading-tight">
          My <span className="text-violet-400">background</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-5 mb-5">
          {/* Formal */}
          <div className="p-6 rounded-2xl bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 transition-colors">
            <div className="w-11 h-11 rounded-xl bg-violet-500/15 border border-violet-500/20 flex items-center justify-center text-xl mb-5">
              🎓
            </div>
            <h3 className="text-white font-semibold mb-1 leading-snug">
              Bachelor of Engineering, Software Engineering
            </h3>
            <p className="text-violet-400 text-sm mb-1">
              Technological University of Peru — Lima, Peru
            </p>
            <p className="text-zinc-600 text-xs mb-5">
              Expected Graduation: December 2024
            </p>
            <div className="space-y-2">
              <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider">
                Key courses
              </p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "Data Structures & Algorithms",
                  "Java OOP",
                  "Web Applications",
                  "Network Configuration",
                  "Databases",
                ].map((c) => (
                  <span
                    key={c}
                    className="text-xs px-2.5 py-1 rounded-md bg-zinc-800 text-zinc-400"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Self-taught */}
          <div className="p-6 rounded-2xl bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 transition-colors">
            <div className="w-11 h-11 rounded-xl bg-violet-500/15 border border-violet-500/20 flex items-center justify-center text-xl mb-5">
              📚
            </div>
            <h3 className="text-white font-semibold mb-1 leading-snug">
              Self-taught — Certificates of Completion
            </h3>
            <p className="text-violet-400 text-sm mb-1">Online Platforms</p>
            <p className="text-zinc-600 text-xs mb-5">Ongoing</p>
            <div className="space-y-2">
              <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider">
                Platforms
              </p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "freeCodeCamp",
                  "Academia X",
                  "EF Standard English Test",
                  "And others",
                ].map((p) => (
                  <span
                    key={p}
                    className="text-xs px-2.5 py-1 rounded-md bg-zinc-800 text-zinc-400"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Languages + Interests */}
        <div className="grid md:grid-cols-2 gap-5">
          <div className="p-5 rounded-2xl bg-gradient-to-r from-violet-950/40 to-zinc-900/80 border border-violet-800/20 flex items-start gap-4">
            <span className="text-2xl">🌐</span>
            <div>
              <h3 className="text-white font-medium mb-1">Languages</h3>
              <p className="text-zinc-400 text-sm">
                <span className="text-zinc-200">Spanish</span> — Native ·{" "}
                <span className="text-zinc-200">English</span> — Advanced (C1)
              </p>
            </div>
          </div>
          <div className="p-5 rounded-2xl bg-gradient-to-r from-violet-950/40 to-zinc-900/80 border border-violet-800/20 flex items-start gap-4">
            <span className="text-2xl">🎬</span>
            <div>
              <h3 className="text-white font-medium mb-1">Interests</h3>
              <p className="text-zinc-400 text-sm">
                Creating tech-focused content on TikTok & Instagram — sharing
                what I learn with the developer community.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
