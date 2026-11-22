import { NavLink, Link } from "react-router-dom";
export function Header() {
    return (<header className="app-header">
      <div className="container app-header__inner">
        <Link to="/" className="brand">
          <span className="brand__mark">⚽</span>
          ScoreScope
        </Link>
        <nav className="nav">
          <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
            Home
          </NavLink>
          <NavLink to="/leagues" className={({ isActive }) => (isActive ? "active" : "")}>
            Leagues
          </NavLink>
        </nav>
        <div className="header-search">
          <span className="header-search__icon">⌕</span>
          <input placeholder="Search leagues, teams…" disabled/>
        </div>
      </div>
    </header>);
}
