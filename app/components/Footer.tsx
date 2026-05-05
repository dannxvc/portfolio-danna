export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-zinc-800/60">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-zinc-600 text-sm">
          © {new Date().getFullYear()} Danna Vila
        </p>
        <p className="text-zinc-700 text-xs">
          Built with Next.js & Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
