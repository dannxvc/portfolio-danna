export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-violet-700/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px),
                           linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 70% 70% at 50% 50%, black 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 70% at 50% 50%, black 30%, transparent 100%)",
        }}
      />

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <p className="fade-up fade-up-1 text-violet-400 text-xs tracking-[0.4em] uppercase font-semibold mb-6">
          Hello world, I&apos;m
        </p>

        <h1 className="fade-up fade-up-2 text-7xl sm:text-8xl md:text-[7rem] font-bold tracking-tight mb-4 bg-gradient-to-br from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent leading-none pb-2">
          Danna Vila
        </h1>

        <div className="fade-up fade-up-3 flex items-center justify-center gap-4 mb-6">
          <div className="h-px w-10 bg-violet-500/50" />
          <h2 className="text-xl md:text-2xl text-zinc-400 font-light">
            Frontend Developer
          </h2>
          <div className="h-px w-10 bg-violet-500/50" />
        </div>

        <p className="fade-up fade-up-4 text-zinc-500 max-w-lg mx-auto leading-relaxed mb-10 text-sm md:text-base">
          Crafting responsive, accessible, and visually compelling interfaces
          with a passion for UI/UX, performance, and clean code.
        </p>

        <div className="fade-up fade-up-5 flex flex-wrap items-center justify-center gap-3 mb-14">
          <a
            href="#experience"
            className="px-6 py-3 bg-violet-600 hover:bg-violet-500 rounded-xl text-white text-sm font-medium transition-colors duration-200"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-xl border border-zinc-700 hover:border-violet-500/50 hover:text-white text-zinc-400 text-sm font-medium transition-all duration-200"
          >
            Get in Touch
          </a>
        </div>

        <div className="fade-up fade-up-5 flex flex-wrap items-center justify-center gap-2">
          {[
            "React.JS",
            "Next.JS",
            "TypeScript",
            "Tailwind CSS",
            "AngularJS",
            "Figma",
            "REST APIs",
          ].map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs rounded-full border border-zinc-800 text-zinc-500 bg-zinc-900/60 hover:border-violet-500/30 hover:text-zinc-400 transition-colors duration-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-600">
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-violet-500/60 to-transparent" />
      </div>
    </section>
  );
}
