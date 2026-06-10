export default function ImagePlaceholder({ label }) {
  return (
    <div className="w-full h-64 border border-dashed border-zinc-300 flex items-center justify-center text-zinc-400">
      {label}
    </div>
  );
}
