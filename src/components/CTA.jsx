import { Link } from "react-router-dom";

export default function CTA({ title, description, buttonText, to }) {
  return (
    <div className="bg-zinc-900 text-white p-10 md:p-16 space-y-6">
      <h2 className="text-2xl md:text-3xl font-bold">{title}</h2>

      <p className="text-zinc-300 max-w-2xl text-sm md:text-base">
        {description}
      </p>

      <Link
        to={to}
        className="inline-block bg-white text-black px-6 py-3 text-sm font-semibold"
      >
        {buttonText}
      </Link>
    </div>
  );
}
