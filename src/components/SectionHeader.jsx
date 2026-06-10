export default function SectionHeader({ eyebrow, title, description }) {
  return (
    <div className="space-y-3 max-w-3xl">
      {eyebrow && (
        <p className="text-xs uppercase tracking-widest text-zinc-500">
          {eyebrow}
        </p>
      )}

      {title && (
        <h2 className="text-3xl md:text-4xl font-bold leading-tight">
          {title}
        </h2>
      )}

      {description && (
        <p className="text-zinc-600 text-sm md:text-base leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
