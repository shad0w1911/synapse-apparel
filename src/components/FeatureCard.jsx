export default function FeatureCard({ title, description, tag }) {
  return (
    <div className="border border-zinc-200 p-6 space-y-3 hover:border-zinc-400 transition">
      {tag && (
        <span className="text-[10px] uppercase tracking-widest text-zinc-400">
          {tag}
        </span>
      )}

      <h3 className="font-semibold text-lg">{title}</h3>

      <p className="text-sm text-zinc-600 leading-relaxed">{description}</p>
    </div>
  );
}
