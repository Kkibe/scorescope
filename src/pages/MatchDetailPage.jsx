import { Link, useParams } from "react-router-dom";
import { matchById, teamById, leagueById } from "../data/seed";
import { TeamCrest } from "../components/TeamCrest";
import { StatusBadge, formatKickoff } from "../components/MatchBits";
export function MatchDetailPage() {
    const { matchId } = useParams();
    const match = matchId ? matchById(matchId) : undefined;
    if (!match) {
        return <div className="error-row">Match not found.</div>;
    }
    const home = teamById(match.homeTeamId);
    const away = teamById(match.awayTeamId);
    const league = leagueById(match.leagueId);
    const { day, time } = formatKickoff(match.kickoff);
    const hasScore = match.homeScore !== null && match.awayScore !== null;
    const homeEvents = match.events.filter((e) => e.teamId === home.id);
    const awayEvents = match.events.filter((e) => e.teamId === away.id);
    return (<div className="page fade-in">
      <div className="container">
        <div className="match-breadcrumb">
          <Link to={league ? `/league/${league.id}` : "/leagues"}>
            {league ? league.name : "Leagues"}
          </Link>
          <span className="sep">/</span>
          <span>{match.round}</span>
        </div>

        <div className="card match-hero">
          <div className="match-hero__top">
            <StatusBadge status={match.status} minute={match.minute}/>
            <span className="match-hero__round">{day} · {time}</span>
          </div>
          <div className="match-hero__teams">
            <div className="match-hero__side">
              <TeamCrest team={home} size={56}/>
              <span className="match-hero__name">{home.name}</span>
            </div>
            <div className="match-hero__score">
              {hasScore ? (<>
                  <span>{match.homeScore}</span>
                  <span className="match-hero__dash">:</span>
                  <span>{match.awayScore}</span>
                </>) : (<span className="match-hero__vs">vs</span>)}
            </div>
            <div className="match-hero__side">
              <TeamCrest team={away} size={56}/>
              <span className="match-hero__name">{away.name}</span>
            </div>
          </div>
          <div className="match-hero__venue">
            {match.stadium} · {home.city}
          </div>
        </div>

        {match.events.length > 0 && (<div className="card match-section">
            <h2 className="match-section__title">Match events</h2>
            <div className="events">
              <ul className="events__col events__col--home">
                {homeEvents.map((e) => (<li key={e.id} className="event">
                    <span className="event__min">{e.minute}'</span>
                    <span className={`event__icon event__icon--${e.type}`}>{eventIcon(e.type)}</span>
                    <span className="event__player">{e.playerName}</span>
                    {e.detail && <span className="event__detail">{e.detail}</span>}
                  </li>))}
              </ul>
              <ul className="events__col events__col--away">
                {awayEvents.map((e) => (<li key={e.id} className="event event--away">
                    <span className="event__player">{e.playerName}</span>
                    {e.detail && <span className="event__detail">{e.detail}</span>}
                    <span className={`event__icon event__icon--${e.type}`}>{eventIcon(e.type)}</span>
                    <span className="event__min">{e.minute}'</span>
                  </li>))}
              </ul>
            </div>
          </div>)}

        {match.stats.length > 0 && (<div className="card match-section">
            <h2 className="match-section__title">Match statistics</h2>
            <div className="stats">
              {match.stats.map((s) => {
                const total = s.home + s.away || 1;
                const homePct = (s.home / total) * 100;
                const awayPct = (s.away / total) * 100;
                return (<div key={s.label} className="stat-row">
                    <span className="stat-row__home">{s.home}</span>
                    <div className="stat-row__bar">
                      <div className="stat-row__label">{s.label}</div>
                      <div className="stat-row__track">
                        <div className="stat-row__fill stat-row__fill--home" style={{ width: `${homePct}%` }}/>
                        <div className="stat-row__fill stat-row__fill--away" style={{ width: `${awayPct}%` }}/>
                      </div>
                    </div>
                    <span className="stat-row__away">{s.away}</span>
                  </div>);
            })}
            </div>
          </div>)}

        {match.events.length === 0 && match.stats.length === 0 && (<div className="card match-section">
            <div className="empty-row">This match hasn't started yet. Check back on {day} at {time}.</div>
          </div>)}
      </div>
    </div>);
}
function eventIcon(type) {
    switch (type) {
        case "goal": return "⚽";
        case "penalty": return "⚽";
        case "own-goal": return "⚽";
        case "yellow": return "🟨";
        case "red": return "🟥";
        case "substitution": return "🔄";
        default: return "•";
    }
}
