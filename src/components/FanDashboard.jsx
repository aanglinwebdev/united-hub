import StandingsTable from "./StandingsTable";
import TopScorers from "./TopScorers";
import PlayerStats from "./PlayerStats"; // we'll create this next
import TeamForm from "./TeamForm"; // we'll create this next

export default function FanDashboard() {
  return (
    <div className="w-full md:w-1/3 space-y-6 md:sticky md:top-6 h-fit">
      {/* Standings */}
      <div>
        <h2 className="text-xl font-bold mb-4">Premier League Standings</h2>
        <StandingsTable />
      </div>

      {/* Top Scorers */}
      <TopScorers />

      {/* Player Stats */}
      <PlayerStats />

      {/* Team Form */}
      <TeamForm />
    </div>
  );
}