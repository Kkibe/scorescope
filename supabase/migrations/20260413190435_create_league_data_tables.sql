/*
  # Create league standings, top scorers, and match details tables

  ## Summary
  Creates tables for league standings, team information, top scorers, and match statistics.

  ## New Tables
  - `league_standings`
    - `id` (uuid, primary key)
    - `league_id` (text) - Links to league
    - `position` (int) - Table position
    - `team_name` (text) - Team name
    - `played` (int) - Matches played
    - `wins` (int) - Wins count
    - `draws` (int) - Draws count
    - `losses` (int) - Losses count
    - `goals_for` (int) - Goals scored
    - `goals_against` (int) - Goals conceded
    - `goal_difference` (int) - GF - GA
    - `points` (int) - Total points

  - `top_scorers`
    - `id` (uuid, primary key)
    - `league_id` (text) - Links to league
    - `rank` (int) - Rank in scorer list
    - `player_name` (text) - Player full name
    - `team_name` (text) - Team name
    - `goals` (int) - Goals scored
    - `assists` (int) - Assists count

  - `match_stats`
    - `id` (uuid, primary key)
    - `match_id` (text) - Matches match ID
    - `home_shots` (int) - Home team shots
    - `away_shots` (int) - Away team shots
    - `home_possession` (int) - Home team possession %
    - `away_possession` (int) - Away team possession %
    - `home_passes` (int) - Home team passes
    - `away_passes` (int) - Away team passes
    - `home_tackles` (int) - Home team tackles
    - `away_tackles` (int) - Away team tackles

  ## Security
  - RLS enabled on all tables
  - Public SELECT policy (stats are publicly readable)
*/

CREATE TABLE IF NOT EXISTS league_standings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  league_id text NOT NULL,
  position int NOT NULL,
  team_name text NOT NULL,
  played int DEFAULT 0,
  wins int DEFAULT 0,
  draws int DEFAULT 0,
  losses int DEFAULT 0,
  goals_for int DEFAULT 0,
  goals_against int DEFAULT 0,
  goal_difference int DEFAULT 0,
  points int DEFAULT 0,
  UNIQUE(league_id, position)
);

CREATE TABLE IF NOT EXISTS top_scorers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  league_id text NOT NULL,
  rank int NOT NULL,
  player_name text NOT NULL,
  team_name text NOT NULL,
  goals int DEFAULT 0,
  assists int DEFAULT 0,
  UNIQUE(league_id, rank)
);

CREATE TABLE IF NOT EXISTS match_stats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  match_id text NOT NULL UNIQUE,
  home_shots int DEFAULT 0,
  away_shots int DEFAULT 0,
  home_possession int DEFAULT 0,
  away_possession int DEFAULT 0,
  home_passes int DEFAULT 0,
  away_passes int DEFAULT 0,
  home_tackles int DEFAULT 0,
  away_tackles int DEFAULT 0
);

ALTER TABLE league_standings ENABLE ROW LEVEL SECURITY;
ALTER TABLE top_scorers ENABLE ROW LEVEL SECURITY;
ALTER TABLE match_stats ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read standings"
  ON league_standings FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can read top scorers"
  ON top_scorers FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can read match stats"
  ON match_stats FOR SELECT
  TO anon, authenticated
  USING (true);
