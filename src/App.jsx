import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "./components/Header";
import { HomePage } from "./pages/HomePage";
import { LeaguesPage } from "./pages/LeaguesPage";
import { LeagueDetailPage } from "./pages/LeagueDetailPage";
import { MatchDetailPage } from "./pages/MatchDetailPage";
export default function App() {
    return (<BrowserRouter>
      <div className="app-shell">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />}/>
          <Route path="/leagues" element={<LeaguesPage />}/>
          <Route path="/league/:leagueId" element={<LeagueDetailPage />}/>
          <Route path="/match/:matchId" element={<MatchDetailPage />}/>
          <Route path="*" element={<HomePage />}/>
        </Routes>
      </div>
    </BrowserRouter>);
}
