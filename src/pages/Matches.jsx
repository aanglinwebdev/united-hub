import { useEffect, useState } from "react";
import { fetchMatches } from "../services/footballService";

export default function Matches() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMatches()
      .then((data) => {
        setMatches(data.slice(0, 5)); // Show only 5 matches
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setError("Failed to load matches");
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-center mt-8">Loading matches...</p>;
  if (error) return <p className="text-center mt-8 text-red-500">{error}</p>;
  if (!matches.length) return <p className="text-center mt-8">No matches found</p>;

  return (
    <div className="max-w-4xl mx-auto mt-8">
      <h2 className="text-2xl font-bold mb-6">Recent Matches (2024 Season)</h2>

      <div className="space-y-4">
        {matches.map((match) => (
          <div
            key={match.fixture.id}
            className="bg-white p-4 rounded-2xl shadow flex justify-between items-center"
          >
            <div className="flex items-center gap-4">
              <img
                src={match.teams.home.logo}
                alt={match.teams.home.name}
                className="w-8 h-8"
              />
              <span className="font-semibold">{match.teams.home.name}</span>

              <span className="mx-2 text-gray-500 font-medium">vs</span>

              <img
                src={match.teams.away.logo}
                alt={match.teams.away.name}
                className="w-8 h-8"
              />
              <span className="font-semibold">{match.teams.away.name}</span>
            </div>

            <div className="text-right text-gray-500 text-sm">
              {new Date(match.fixture.date).toLocaleDateString()} <br />
              {match.league.name}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}