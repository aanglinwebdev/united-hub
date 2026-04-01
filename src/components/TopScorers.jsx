import topScorers from "../data/topScorers";

export default function TopScorers() {
  return (
    <div className="bg-white rounded-2xl shadow p-4 mt-6">
      <h2 className="text-lg font-bold mb-4">Top Scorers</h2>

      <div className="space-y-3">
        {topScorers.map((player, index) => (
          <div
            key={index}
            className="flex items-center justify-between"
          >
            {/* Left side */}
            <div className="flex items-center gap-3">
              <span className="font-bold text-gray-500 w-5">
                {index + 1}
              </span>

              <img
                src={player.player.photo}
                alt={player.player.name}
                className="w-8 h-8 rounded-full object-cover"
              />

              <div>
                <p className="text-sm font-semibold">
                  {player.player.name}
                </p>
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <img
                    src={player.team.logo}
                    alt={player.team.name}
                    className="w-4 h-4"
                  />
                  {player.team.name}
                </div>
              </div>
            </div>

            {/* Goals */}
            <div className="font-bold text-red-600">
              {player.goals}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}