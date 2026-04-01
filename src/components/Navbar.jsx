import { NavLink } from "react-router-dom";

export default function Navbar() {
  const navItems = [
    { label: "Home", path: "/" },
    { label: "Matches", path: "/matches" },
    { label: "Polls", path: "/polls" },
    { label: "Community", path: "/community" },
  ];

  return (
    <header className="bg-red-700 text-white p-4">
  <div className="flex justify-between items-center">
    {/* Logo + title */}
    <div className="flex items-center gap-3">
      <img
        src="https://media.api-sports.io/football/teams/33.png"
        alt="Manchester United"
        className="w-10 h-10 object-contain"
      />
      <h1 className="text-2xl font-bold">United Hub</h1>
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