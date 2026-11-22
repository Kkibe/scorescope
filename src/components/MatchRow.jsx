import { Link } from "react-router-dom";
import { teamById } from "../data/seed";
import { TeamCrest } from "./TeamCrest";
import { StatusBadge, formatKickoff } from "./MatchBits";
export function MatchRow({ match }) {
    const home = teamById(match.homeTeamId);
    const away = teamById(match.awayTeamId);
    const { day, time } = formatKickoff(match.kickoff);
    const hasScore = match.homeScore !== null && match.awayScore !== null;
    return (<Link to={`/match/${match.id}`} className="match-row fade-in">
      <div className="match-row__meta">
        <span className="match-row__day">{day}</span>
        <span className="match-row__time">{time}</span>
      </div>
      <div className="match-row__body">
        <div className="match-row__team">
          <TeamCrest team={home} size={22}/>
          <span className="match-row__name">{home.shortName}</span>
          <span className="match-row__score">{hasScore ? match.homeScore : ""}</span>
        </div>
        {/*<div className="match-row__team">
          <TeamCrest team={away} size={22}/>
          <span className="match-row__name">{away.shortName}</span>
          <span className="match-row__score">{hasScore ? match.awayScore : ""}</span>
        </div>*/}
      </div>
      <div className="match-row__status">
        <StatusBadge status={match.status} minute={match.minute}/>
      </div>
    </Link>);
}