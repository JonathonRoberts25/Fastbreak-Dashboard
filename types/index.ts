export interface PlayerStats {
  games_played: number;
  player_id: number;
  season: number;
  min: string;
  pts: number;
  reb: number;
  ast: number;
  stl: number;
  blk: number;
  jersey_number:number;
  turnover: number;
  fg_pct: number;
  fg3_pct: number;
  ft_pct: number;
}

export interface PlayerInfo {
  id: number;
  first_name: string;
  last_name: string;
  position: string;
  team_id: number;
}