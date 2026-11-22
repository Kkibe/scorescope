import { Link } from "react-router-dom";
import { leagues, matches, teamById } from "../data/seed";
import { MatchRow } from "../components/MatchRow";
export function HomePage() {
    const now = Date.now();
    const live = matches.filter((m) => m.status === "live");
    const recent = matches
        .filter((m) => m.status === "finished")
        .sort((a, b) => +new Date(b.kickoff) - +new Date(a.kickoff))
        .slice(0, 6);
    const upcoming = matches
        .filter((m) => m.status === "scheduled" && +new Date(m.kickoff) > now)
        .sort((a, b) => +new Date(a.kickoff) - +new Date(b.kickoff))
        .slice(0, 4);
    return (<div className="page fade-in">
      <div className="container">
        <div className="hero">
          <h1 className="hero__title">Every score. Every stat.</h1>
          <p className="hero__sub">
            Live football scores, league standings, fixtures and top scorers — all in one place.
          </p>
        </div>

        <div className="featured-leagues">
          {leagues.slice(0, 5).map((l) => (<Link key={l.id} to={`/league/${l.id}`} className="league-chip card">
              <span className="league-chip__mark" style={{ background: chipColor(l.id) }}>{l.name[0]}</span>
              <span className="league-chip__name">{l.name}</span>
              <span className="league-chip__country">{l.country}</span>
            </Link>))}
        </div>

        {live.length > 0 && (<>
            <div className="section-head"><h2>Live now</h2></div>
            <div className="card match-list">
              {live.map((m) => <MatchRow key={m.id} match={m}/>)}
            </div>
          </>)}

        <div className="home-grid">
          <div>
            <div className="section-head"><h2>Recent results</h2></div>
            <div className="card match-list">
              {recent.map((m) => <MatchRow key={m.id} match={m}/>)}
            </div>
          </div>
          <div>
            <div className="section-head"><h2>Upcoming</h2></div>
            <div className="card match-list">
              {upcoming.length ? (upcoming.map((m) => <MatchRow key={m.id} match={m}/>)) : (<div className="empty-row">No upcoming fixtures.</div>)}
            </div>
            <div className="section-head" style={{ marginTop: 24 }}>
              <h2>Top teams</h2>
              <Link to="/leagues">All leagues</Link>
            </div>
            <div className="card mini-teams">
              {["mci", "rma", "bay", "bar", "int"].map((id) => {
            const t = teamById(id);
            return (<div key={id} className="mini-team">
                    <span className="mini-team__dot" style={{ background: chipColor(id) }}/>
                    {t.name}
                  </div>);
        })}
            </div>
          </div>
        </div>
      </div>
    </div>);
}
function chipColor(id) {
    const map = {
        epl: "#6366f1",
        laliga: "#f59e0b",
        seriea: "#0ea5e9",
        bundesliga: "#f97316",
        ucl: "#1e3a8a",
        mci: "#6cabdd",
        rma: "#febe10",
        bay: "#dc052d",
        bar: "#a50044",
        int: "#0068a8",
    };
    return map[id] || "#0ea5e9";
}
