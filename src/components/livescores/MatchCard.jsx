import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
function StatusBadge({ match }) {
    if (match.status === 'LIVE') {
        return (<Box sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
                px: 1.25,
                py: 0.4,
                borderRadius: 1.5,
                bgcolor: 'rgba(0, 200, 83, 0.15)',
                border: '1px solid rgba(0, 200, 83, 0.35)',
                minWidth: 60,
                justifyContent: 'center',
            }}>
        <Box sx={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                bgcolor: 'primary.main',
                flexShrink: 0,
                animation: 'blink 1.5s infinite',
                '@keyframes blink': {
                    '0%, 100%': { opacity: 1 },
                    '50%': { opacity: 0.3 },
                },
            }}/>
        <Typography sx={{ color: 'primary.main', fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.03em' }}>
          {match.minute}'
        </Typography>
      </Box>);
    }
    if (match.status === 'HT') {
        return (<Chip label="HT" size="small" sx={{
                bgcolor: 'rgba(255, 145, 0, 0.15)',
                color: 'secondary.main',
                border: '1px solid rgba(255, 145, 0, 0.3)',
                fontWeight: 700,
                fontSize: '0.7rem',
                height: 24,
                minWidth: 60,
            }}/>);
    }
    if (match.status === 'FT') {
        return (<Chip label="FT" size="small" sx={{
                bgcolor: 'rgba(255,255,255,0.05)',
                color: 'text.secondary',
                fontWeight: 700,
                fontSize: '0.7rem',
                height: 24,
                minWidth: 60,
            }}/>);
    }
    return (<Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, minWidth: 60, textAlign: 'center' }}>
      {match.startTime}
    </Typography>);
}
function TeamRow({ name, shortName, badge, score, isWinning }) {
    return (<Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flex: 1 }}>
      <Typography sx={{ fontSize: '1.2rem', lineHeight: 1 }}>{badge}</Typography>
      <Typography variant="body2" sx={{
            fontWeight: isWinning ? 700 : 500,
            color: isWinning ? 'text.primary' : 'text.secondary',
            flex: 1,
            fontSize: { xs: '0.82rem', sm: '0.9rem' },
            display: { xs: 'none', sm: 'block' },
        }}>
        {name}
      </Typography>
      <Typography variant="body2" sx={{
            fontWeight: isWinning ? 700 : 500,
            color: isWinning ? 'text.primary' : 'text.secondary',
            flex: 1,
            fontSize: '0.82rem',
            display: { xs: 'block', sm: 'none' },
        }}>
        {shortName}
      </Typography>
      {score !== undefined && (<Typography variant="h6" sx={{
                fontWeight: 800,
                color: isWinning ? 'text.primary' : 'text.secondary',
                fontSize: { xs: '1rem', sm: '1.1rem' },
                minWidth: 20,
                textAlign: 'right',
            }}>
          {score}
        </Typography>)}
    </Box>);
}
export default function MatchCard({ match }) {
    const { homeTeam, awayTeam, status } = match;
    const isFinished = status === 'FT' || status === 'LIVE' || status === 'HT';
    const homeWins = isFinished && homeTeam.score !== undefined && awayTeam.score !== undefined && homeTeam.score > awayTeam.score;
    const awayWins = isFinished && homeTeam.score !== undefined && awayTeam.score !== undefined && awayTeam.score > homeTeam.score;
    const isLive = status === 'LIVE' || status === 'HT';
    return (<Box sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            px: 2.5,
            py: 1.75,
            borderRadius: 2,
            bgcolor: isLive ? 'rgba(0, 200, 83, 0.03)' : 'transparent',
            transition: 'background-color 0.2s',
            '&:hover': {
                bgcolor: isLive ? 'rgba(0, 200, 83, 0.06)' : 'rgba(255,255,255,0.03)',
                cursor: 'pointer',
            },
        }}>
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
        <TeamRow name={homeTeam.name} shortName={homeTeam.shortName} badge={homeTeam.badge} score={homeTeam.score} isWinning={homeWins}/>
        <TeamRow name={awayTeam.name} shortName={awayTeam.shortName} badge={awayTeam.badge} score={awayTeam.score} isWinning={awayWins}/>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'center', minWidth: 70 }}>
        <StatusBadge match={match}/>
      </Box>
    </Box>);
}
