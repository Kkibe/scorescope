import { useState } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import { LEAGUES } from '../data/mockScores';
import LeagueSection from '../components/livescores/LeagueSection';
import MatchDetailModal from '../components/livescores/MatchDetailModal';
const ALL_TAB = 'all';
export default function LiveScoresPage({ onLeaguesClick }) {
    const [activeLeague, setActiveLeague] = useState(ALL_TAB);
    const [selectedMatchId, setSelectedMatchId] = useState(null);
    const totalLive = LEAGUES.flatMap(l => l.matches).filter(m => m.status === 'LIVE' || m.status === 'HT').length;
    const displayedLeagues = activeLeague === ALL_TAB
        ? LEAGUES
        : LEAGUES.filter(l => l.id === activeLeague);
    return (<Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Box sx={{
            background: 'linear-gradient(180deg, rgba(0,200,83,0.06) 0%, transparent 100%)',
            borderBottom: '1px solid',
            borderColor: 'divider',
            pb: 0,
        }}>
        <Container maxWidth="lg" sx={{ pt: 4, pb: 0 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 800, color: 'text.primary', lineHeight: 1.1 }}>
                Live Scores
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                Real-time scores from top European leagues
              </Typography>
            </Box>
            {totalLive > 0 && (<Chip label={`${totalLive} matches live`} sx={{
                bgcolor: 'rgba(0, 200, 83, 0.15)',
                color: 'primary.main',
                border: '1px solid rgba(0, 200, 83, 0.3)',
                fontWeight: 700,
                ml: 'auto',
            }}/>)}
            {onLeaguesClick && (<Chip label="Browse Leagues" onClick={onLeaguesClick} sx={{
                bgcolor: 'rgba(255, 145, 0, 0.15)',
                color: 'secondary.main',
                border: '1px solid rgba(255, 145, 0, 0.3)',
                fontWeight: 700,
                cursor: 'pointer',
            }}/>)}
          </Box>

          <Tabs value={activeLeague} onChange={(_, v) => setActiveLeague(v)} variant="scrollable" scrollButtons="auto" allowScrollButtonsMobile sx={{
            '& .MuiTabs-indicator': {
                bgcolor: 'primary.main',
                height: 3,
                borderRadius: '3px 3px 0 0',
            },
            '& .MuiTab-root': {
                color: 'text.secondary',
                '&.Mui-selected': { color: 'primary.main' },
            },
        }}>
            <Tab label="All Leagues" value={ALL_TAB} sx={{ minWidth: 100 }}/>
            {LEAGUES.map(league => (<Tab key={league.id} label={<Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                    <span>{league.flag}</span>
                    <span>{league.name}</span>
                  </Box>} value={league.id}/>))}
          </Tabs>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Grid container spacing={3}>
          {displayedLeagues.map(league => (<Grid key={league.id} size={{ xs: 12, lg: 6 }}>
              <LeagueSection league={league} onLeagueClick={onLeaguesClick} onMatchClick={setSelectedMatchId}/>
            </Grid>))}
        </Grid>
      </Container>

      {selectedMatchId && (<MatchDetailModal match={LEAGUES.flatMap(l => l.matches).find(m => m.id === selectedMatchId)} open={!!selectedMatchId} onClose={() => setSelectedMatchId(null)}/>)}
    </Box>);
}
