import { useEffect, useState } from "react";
import { fetchStandings } from "../services/footballService";

export default function StandingsTable() {
  const [standings, setStandings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
  let isMounted = true;

  fetchStandings()
    .then((data) => {
      if (isMounted) setStandings(data);
    })
    .catch(() => setError("Failed to load standings"))
    .finally(() => setLoading(false));

  return () => {
    isMounted = false;
  };
}, []);

  if (loading) return <p>Loading standings...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <table className="w-full text-sm text-left border rounded-lg shadow">
      <thead className="bg-red-700 text-white">
        <tr>
          <th className="px-2 py-1">Pos</th>
          <th className="px-2 py-1">Team</th>
          <th className="px-2 py-1">P</th>
          <th className="px-2 py-1">W</th>
          <th className="px-2 py-1">D</th>
          <th className="px-2 py-1">L</th>
          <th className="px-2 py-1">Pts</th>
        </tr>
      </thead>
      <tbody>
        {standings.map((team, index) => (
          <tr key={team.team.id} className={team.team.name === "Manchester United" ? "bg-yellow-100 font-semibold" : ""}>
            <td className="px-2 py-1">{index + 1}</td>
            <td className="px-2 py-1 flex items-center gap-2">
              <img src={team.team.logo} alt={team.team.name} className="w-5 h-5" />
              {team.team.name}
            </td>
            <td className="px-2 py-1">{team.all.played}</td>
            <td className="px-2 py-1">{team.all.win}</td>
            <td className="px-2 py-1">{team.all.draw}</td>
            <td className="px-2 py-1">{team.all.lose}</td>
            <td className="px-2 py-1">{team.points}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}