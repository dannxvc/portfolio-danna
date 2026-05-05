import SectionLabel from "./SectionLabel";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/dannxvc",
    description: "dannxvc",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/dannxvc",
    description: "dannxvc",
  },
  {
    label: "Email",
    href: "mailto:dannavila.1809@gmail.com",
    description: "dannavila.1809@gmail.com",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-28 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <SectionLabel label="Contact" />
        <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4 leading-tight">
          Let&apos;s work{" "}
          <span className="text-violet-400">together</span>
        </h2>
        <p className="text-zinc-500 leading-relaxed mb-12 text-sm md:text-base">
          I&apos;m currently open to new opportunities. Whether you have a
          project, a question, or just want to say hello — my inbox is always
          open.
        </p>

        <a
          href="mailto:dannavila.1809@gmail.com"
          className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-medium transition-colors duration-200 text-sm mb-16 shadow-lg shadow-violet-500/20"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
          Say Hello
        </a>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-1"
            >
              <span className="text-zinc-600 text-xs uppercase tracking-widest group-hover:text-violet-400 transition-colors duration-200">
                {s.label}
              </span>
              <span className="text-zinc-400 text-sm group-hover:text-white transition-colors duration-200">
                {s.description}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
