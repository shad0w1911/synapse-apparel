import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const nav = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/architecture", label: "Architecture" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-zinc-200">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <Link to="/" className="font-bold tracking-tight">
          SYNAPSE
        </Link>

        <nav className="flex gap-6 text-sm">
          {nav.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`${
                location.pathname === item.path
                  ? "text-black font-semibold"
                  : "text-zinc-500"
              } hover:text-black transition`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
