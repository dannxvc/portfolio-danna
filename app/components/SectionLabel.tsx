export default function SectionLabel({ label }: { label: string }) {
  return (
    <div className="inline-flex items-center gap-3">
      <div className="w-6 h-px bg-violet-500" />
      <span className="text-violet-400 text-xs tracking-[0.25em] uppercase font-semibold">
        {label}
      </span>
    </div>
  );
}
