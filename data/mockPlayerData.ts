/*
Mock data is organized in JSON format.
*/

// data/mockPlayerData.ts

export const MOCK_HORNETS_ROSTER = [
  { player_id: 1, first_name: 'Miles', last_name: 'Bridges', jersey_number: '0', pts: 21.0, reb: 7.3, ast: 3.3, fg_pct: 0.462, fg3_pct: 0.349, games_played: 69, mp: 37.4 },
  { player_id: 2, first_name: 'Terry', last_name: 'Rozier', jersey_number: '3', pts: 23.2, reb: 3.9, ast: 6.6, fg_pct: 0.459, fg3_pct: 0.358, games_played: 30, mp: 35.5 },
  { player_id: 3, first_name: 'LaMelo', last_name: 'Ball', jersey_number: '1', pts: 23.9, reb: 5.1, ast: 8.0, fg_pct: 0.433, fg3_pct: 0.355, games_played: 22, mp: 32.3 },
  { player_id: 4, first_name: 'Brandon', last_name: 'Miller', jersey_number: '24', pts: 17.3, reb: 4.3, ast: 2.4, fg_pct: 0.440, fg3_pct: 0.373, games_played: 74, mp: 32.2 },
  { player_id: 5, first_name: 'Gordon', last_name: 'Hayward', jersey_number: '20', pts: 14.5, reb: 4.7, ast: 4.6, fg_pct: 0.468, fg3_pct: 0.361, games_played: 25, mp: 31.9 },
  { player_id: 6, first_name: 'Tre', last_name: 'Mann', jersey_number: '23', pts: 11.9, reb: 4.5, ast: 5.2, fg_pct: 0.453, fg3_pct: 0.364, games_played: 28, mp: 31.0 },
  { player_id: 7, first_name: 'Grant', last_name: 'Williams', jersey_number: '2', pts: 13.9, reb: 5.1, ast: 3.2, fg_pct: 0.503, fg3_pct: 0.373, games_played: 29, mp: 30.6 },
  { player_id: 8, first_name: 'P.J.', last_name: 'Washington', jersey_number: '25', pts: 13.6, reb: 5.3, ast: 2.2, fg_pct: 0.446, fg3_pct: 0.324, games_played: 44, mp: 29.2 },
  { player_id: 9, first_name: 'Vasilije', last_name: 'Micić', jersey_number: '22', pts: 10.8, reb: 2.1, ast: 6.2, fg_pct: 0.437, fg3_pct: 0.294, games_played: 30, mp: 27.2 },
  { player_id: 10, first_name: 'Cody', last_name: 'Martin', jersey_number: '11', pts: 7.5, reb: 3.9, ast: 3.7, fg_pct: 0.381, fg3_pct: 0.314, games_played: 28, mp: 26.9 },
  { player_id: 11, first_name: 'Mark', last_name: 'Williams', jersey_number: '5', pts: 12.7, reb: 9.7, ast: 1.2, fg_pct: 0.649, fg3_pct: 0.0, games_played: 19, mp: 26.7 },
  { player_id: 12, first_name: 'Nick', last_name: 'Richards', jersey_number: '14', pts: 9.7, reb: 8.0, ast: 0.8, fg_pct: 0.691, fg3_pct: 0.0, games_played: 67, mp: 26.3 },
  { player_id: 13, first_name: 'Dāvis', last_name: 'Bertāns', jersey_number: '9', pts: 8.8, reb: 1.8, ast: 0.9, fg_pct: 0.394, fg3_pct: 0.375, games_played: 28, mp: 20.8 },
  { player_id: 14, first_name: 'Seth', last_name: 'Curry', jersey_number: '30', pts: 9.0, reb: 2.0, ast: 1.8, fg_pct: 0.441, fg3_pct: 0.321, games_played: 8, mp: 19.9 },
  { player_id: 15, first_name: 'Aleksej', last_name: 'Pokusevski', jersey_number: '17', pts: 7.4, reb: 4.4, ast: 1.7, fg_pct: 0.429, fg3_pct: 0.364, games_played: 18, mp: 19.2 },
  { player_id: 16, first_name: 'Ish', last_name: 'Smith', jersey_number: '10', pts: 3.2, reb: 1.8, ast: 3.4, fg_pct: 0.418, fg3_pct: 0.500, games_played: 43, mp: 17.2 },
  { player_id: 17, first_name: 'Théo', last_name: 'Maledon', jersey_number: '6', pts: 4.2, reb: 1.8, ast: 2.2, fg_pct: 0.288, fg3_pct: 0.167, games_played: 13, mp: 15.4 },
  { player_id: 18, first_name: 'Bryce', last_name: 'McGowens', jersey_number: '7', pts: 5.1, reb: 1.7, ast: 0.9, fg_pct: 0.439, fg3_pct: 0.333, games_played: 59, mp: 14.9 },
  { player_id: 19, first_name: 'Nick', last_name: 'Smith Jr.', jersey_number: '8', pts: 5.9, reb: 1.4, ast: 1.2, fg_pct: 0.391, fg3_pct: 0.432, games_played: 51, mp: 14.3 },
  { player_id: 20, first_name: 'Marques', last_name: 'Bolden', jersey_number: '21', pts: 4.1, reb: 3.6, ast: 0.4, fg_pct: 0.680, fg3_pct: 0.0, games_played: 9, mp: 13.1 },
  { player_id: 21, first_name: 'JT', last_name: 'Thor', jersey_number: '21', pts: 3.2, reb: 2.3, ast: 0.5, fg_pct: 0.437, fg3_pct: 0.346, games_played: 63, mp: 12.4 },
  { player_id: 22, first_name: 'Nathan', last_name: 'Mensah', jersey_number: '31', pts: 1.3, reb: 2.6, ast: 0.4, fg_pct: 0.429, fg3_pct: 0.0, games_played: 25, mp: 12.3 },
  { player_id: 23, first_name: 'Leaky', last_name: 'Black', jersey_number: '12', pts: 2.7, reb: 1.8, ast: 0.9, fg_pct: 0.481, fg3_pct: 0.450, games_played: 26, mp: 10.9 },
  { player_id: 24, first_name: 'Frank', last_name: 'Ntilikina', jersey_number: '0', pts: 1.0, reb: 1.2, ast: 0.8, fg_pct: 0.111, fg3_pct: 0.125, games_played: 5, mp: 8.6 },
  { player_id: 25, first_name: 'Amari', last_name: 'Bailey', jersey_number: '18', pts: 2.3, reb: 0.9, ast: 0.7, fg_pct: 0.333, fg3_pct: 0.125, games_played: 10, mp: 6.5 },
  { player_id: 26, first_name: 'James', last_name: 'Bouknight', jersey_number: '4', pts: 3.6, reb: 0.6, ast: 0.4, fg_pct: 0.439, fg3_pct: 0.433, games_played: 14, mp: 5.8 }
];