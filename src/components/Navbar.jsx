import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="bg-red-700 text-white p-4">
    
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">United Hub</h1>

        <nav className="flex gap-4">
          <Link to="/" className="hover:text-gray-200">
            Home
          </Link>
          <Link to="/matches" className="hover:text-gray-200">
            Matches
          </Link>
          <Link to="/polls" className="hover:text-gray-200">
            Polls
          </Link>
          <Link to="/community" className="hover:text-gray-200">
            Community
          </Link>
        </nav>
      </div>
    </header>
  );
}