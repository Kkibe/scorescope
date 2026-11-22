import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import { leagueById, matchesByLeague, standingsByLeague, scorersByLeague, teamById, } from "../data/seed";
import { MatchRow } from "../components/MatchRow";
import { TeamCrest } from "../components/TeamCrest";
import { FormPill } from "../components/MatchBits";
export function LeagueDetailPage() {
    const { leagueId } = useParams();
    const [tab, setTab] = useState("overview");
    const league = leagueId ? leagueById(leagueId) : undefined;
    if (!league) {
        return <div className="error-row">League not found.</div>;
    }
    const table = standingsByLeague(league.id);
    const allMatches = matchesByLeague(league.id);
    const finished = allMatches
        .filter((m) => m.status === "finished")
        .sort((a, b) => +new Date(b.kickoff) - +new Date(a.kickoff));
    const upcoming = allMatches
        .filter((m) => m.status === "scheduled")
        .sort((a, b) => +new Date(a.kickoff) - +new Date(b.kickoff));
    const topScorers = scorersByLeague(league.id);
    const tabs = [
        { id: "overview", label: "Overview" },
        { id: "standings", label: "Standings" },
        { id: "fixtures", label: "Fixtures" },
        { id: "scorers", label: "Top Scorers" },
        { id: "info", label: "Info" },
    ];
    return (<div className="page fade-in">
      <div className="container">
        <div className="league-hero">
          <div className="league-hero__crest" style={{ background: `linear-gradient(135deg, #0ea5e9, #38bdf8)` }}>
            <span>{league.name[0]}</span>
          </div>
          <div>
            <div className="league-hero__country">{league.country}</div>
            <h1 className="league-hero__name">{league.name}</h1>
            <div className="league-hero__sub">
              Season {league.season} · Matchday {league.matchday}
            </div>
          </div>
        </div>

        <div className="tabs">
          {tabs.map((t) => (<button key={t.id} className={`tab ${tab === t.id ? "active" : ""}`} onClick={() => setTab(t.id)}>
              {t.label}
            </button>))}
        </div>

        {tab === "overview" && (<Overview leagueId={league.id}/>)}

        {tab === "standings" && (<StandingsTable rows={table} compact={false}/>)}

        {tab === "fixtures" && (<div>
            {upcoming.length > 0 && (<>
                <div className="section-head"><h2>Upcoming</h2></div>
                <div className="card match-list">
                  {upcoming.map((m) => <MatchRow key={m.id} match={m}/>)}
                </div>
              </>)}
            <div className="section-head" style={{ marginTop: 26 }}><h2>Results</h2></div>
            <div className="card match-list">
              {finished.map((m) => <MatchRow key={m.id} match={m}/>)}
            </div>
          </div>)}

        {tab === "scorers" && <ScorersTable scorers={topScorers}/>}

        {tab === "info" && (<div className="card info-card">
            <h2>About this competition</h2>
            <p>{league.description}</p>
            <ul className="info-list">
              <li><span>Country</span><span>{league.country}</span></li>
              <li><span>Season</span><span>{league.season}</span></li>
              <li><span>Current matchday</span><span>{league.matchday}</span></li>
              <li><span>Tier</span><span>{league.tier === 0 ? "Continental" : `Tier ${league.tier}`}</span></li>
            </ul>
          </div>)}
      </div>
    </div>);
}
function Overview({ leagueId }) {
    const table = standingsByLeague(leagueId);
    const matches = matchesByLeague(leagueId);
    const recent = matches
        .filter((m) => m.status === "finished")
        .sort((a, b) => +new Date(b.kickoff) - +new Date(a.kickoff))
        .slice(0, 4);
    const upcoming = matches
        .filter((m) => m.status === "scheduled")
        .sort((a, b) => +new Date(a.kickoff) - +new Date(b.kickoff))
        .slice(0, 3);
    const top = scorersByLeague(leagueId).slice(0, 5);
    return (<div className="overview-grid">
      <div className="overview-main">
        <div className="section-head"><h2>Recent results</h2></div>
        <div className="card match-list">
          {recent.map((m) => <MatchRow key={m.id} match={m}/>)}
        </div>
        <div className="section-head" style={{ marginTop: 24 }}><h2>Upcoming fixtures</h2></div>
        <div className="card match-list">
          {upcoming.length ? (upcoming.map((m) => <MatchRow key={m.id} match={m}/>)) : (<div className="empty-row">No upcoming fixtures.</div>)}
        </div>
      </div>
      <div className="overview-side">
        <div className="section-head"><h2>Standings</h2><Link to={`/league/${leagueId}`} onClick={() => window.scrollTo(0, 0)}>Full table</Link></div>
        <div className="card">
          <StandingsTable rows={table.slice(0, 5)} compact/>
        </div>
        <div className="section-head" style={{ marginTop: 24 }}><h2>Top scorers</h2></div>
        <div className="card">
          <ScorersTable scorers={top} compact/>
        </div>
      </div>
    </div>);
}
function StandingsTable({ rows, compact, }) {
    return (<div className="standings">
      <table>
        <thead>
          <tr>
            <th className="col-pos">#</th>
            <th className="col-team">Team</th>
            <th>P</th>
            <th>W</th>
            <th>D</th>
            <th>L</th>
            {!compact && <th>GF</th>}
            {!compact && <th>GA</th>}
            {!compact && <th>GD</th>}
            <th>PTS</th>
            {!compact && <th className="col-form">Form</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => {
            const team = teamById(r.teamId);
            const gd = r.goalsFor - r.goalsAgainst;
            return (<tr key={r.teamId} className={r.position <= 4 ? "qual-zone" : ""}>
                <td className="col-pos">{r.position}</td>
                <td className="col-team">
                  <TeamCrest team={team} size={22}/>
                  <span className="standings__name">{compact ? team.shortName : team.name}</span>
                </td>
                <td>{r.played}</td>
                <td>{r.won}</td>
                <td>{r.drawn}</td>
                <td>{r.lost}</td>
                {!compact && <td>{r.goalsFor}</td>}
                {!compact && <td>{r.goalsAgainst}</td>}
                {!compact && <td className={gd > 0 ? "pos" : gd < 0 ? "neg" : ""}>{gd > 0 ? `+${gd}` : gd}</td>}
                <td className="col-pts">{r.points}</td>
                {!compact && (<td className="col-form">
                    <div className="form-row">
                      {r.form.map((f, i) => <FormPill key={i} result={f}/>)}
                    </div>
                  </td>)}
              </tr>);
        })}
        </tbody>
      </table>
    </div>);
}
function ScorersTable({ scorers, compact, }) {
    return (<div className="scorers">
      <table>
        <thead>
          <tr>
            <th className="col-pos">#</th>
            <th className="col-player">Player</th>
            {!compact && <th>Team</th>}
            {!compact && <th>Apps</th>}
            {!compact && <th>Assists</th>}
            {!compact && <th>Pen</th>}
            <th>Goals</th>
          </tr>
        </thead>
        <tbody>
          {scorers.map((s, i) => {
            const team = teamById(s.teamId);
            return (<tr key={s.id}>
                <td className="col-pos">{i + 1}</td>
                <td className="col-player">
                  <span className="scorers__name">{s.playerName}</span>
                  {compact && <span className="scorers__team">{team.shortName}</span>}
                </td>
                {!compact && (<td className="col-team-mini">
                    <TeamCrest team={team} size={18}/>
                    <span>{team.shortName}</span>
                  </td>)}
                {!compact && <td>{s.appearances}</td>}
                {!compact && <td>{s.assists}</td>}
                {!compact && <td>{s.penalties}</td>}
                <td className="col-pts">{s.goals}</td>
              </tr>);
        })}
        </tbody>
      </table>
    </div>);
}
