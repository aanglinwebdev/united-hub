export async function fetchMatches() {
  const API_KEY = import.meta.env.VITE_FOOTBALL_API_KEY;

  // Free plan allows only seasons 2022, 2023, 2024
  const url = "https://v3.football.api-sports.io/fixtures?team=33&season=2024";

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "x-apisports-key": API_KEY,
    },
  });

  const data = await response.json();
  console.log("FULL API RESPONSE:", data);

  return data.response || [];
}

// src/services/footballService.js
import standings from "../data/Standings";

export async function fetchStandings() {
  return standings;
}