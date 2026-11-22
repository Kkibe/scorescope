import { Link } from "react-router-dom";
import { leagues } from "../data/seed";
export function LeaguesPage() {
    return (<div className="page fade-in">
      <div className="container">
        <h1 className="page__title">Leagues</h1>
        <p className="page__subtitle">Browse competitions, standings, fixtures and top scorers.</p>
        <div className="league-grid">
          {leagues.map((l) => (<Link key={l.id} to={`/league/${l.id}`} className="league-card card">
              <div className="league-card__crest" style={{ background: crestGradient(l.id) }}>
                <span>{l.name[0]}</span>
              </div>
              <div className="league-card__body">
                <div className="league-card__name">{l.name}</div>
                <div className="league-card__country">{l.country}</div>
                <div className="league-card__meta">Season {l.season} · MD {l.matchday}</div>
              </div>
              <div className="league-card__arrow">›</div>
            </Link>))}
        </div>
      </div>
    </div>);
}
function crestGradient(id) {
    const palettes = {
        epl: "linear-gradient(135deg, #6366f1, #8b5cf6)",
        laliga: "linear-gradient(135deg, #f59e0b, #ef4444)",
        seriea: "linear-gradient(135deg, #0ea5e9, #14b8a6)",
        bundesliga: "linear-gradient(135deg, #f97316, #ef4444)",
        ucl: "linear-gradient(135deg, #0f172a, #1e3a8a)",
    };
    return palettes[id] || "linear-gradient(135deg, #0ea5e9, #38bdf8)";
}
