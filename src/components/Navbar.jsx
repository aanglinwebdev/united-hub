import { NavLink } from "react-router-dom";

export default function Navbar() {
  const navItems = [
    { label: "Home", path: "/" },
    { label: "Matches", path: "/matches" },
    { label: "Polls", path: "/polls" },
    { label: "Community", path: "/community" },
  ];

  return (
    <header className="bg-gradient-to-r from-red-700 to-red-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white rounded-full"></div>
          <h1 className="text-2xl font-bold tracking-wide">United Hub</h1>
        </div>

        <nav className="flex gap-6">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg transition ${
                  isActive
                    ? "bg-white text-red-700 font-semibold"
                    : "hover:bg-red-600"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}