import playerStats from "../data/playerStats";

export default function PlayerStats() {
  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <h2 className="text-lg font-bold mb-4">Player Stats</h2>
      <div className="space-y-2">
        {playerStats.map((p, idx) => (
          <div key={idx} className="flex justify-between text-sm">
            <span>{p.player} ({p.team})</span>
            <span className="text-red-600 font-semibold">
              {p.assists} A | {p.xG} xG
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}