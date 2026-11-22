import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';
import MatchCard from './MatchCard';
export default function LeagueSection({ league, onLeagueClick, onMatchClick }) {
    const liveCount = league.matches.filter(m => m.status === 'LIVE' || m.status === 'HT').length;
    return (<Box sx={{
            borderRadius: 3,
            bgcolor: 'background.paper',
            border: '1px solid',
            borderColor: 'divider',
            overflow: 'hidden',
        }}>
      <Box sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            px: 2.5,
            py: 1.75,
            borderBottom: '1px solid',
            borderColor: 'divider',
            bgcolor: 'rgba(255,255,255,0.02)',
        }}>
        <Typography sx={{ fontSize: '1.1rem' }}>{league.flag}</Typography>
        <Box sx={{ flex: 1 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.primary', lineHeight: 1.2 }}>
            {league.name}
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {league.country}
          </Typography>
        </Box>
        {liveCount > 0 && (<Chip label={`${liveCount} LIVE`} size="small" sx={{
                bgcolor: 'rgba(0, 200, 83, 0.15)',
                color: 'primary.main',
                border: '1px solid rgba(0, 200, 83, 0.3)',
                fontWeight: 700,
                fontSize: '0.65rem',
                height: 22,
            }}/>)}
        {onLeagueClick && (<Divider orientation="vertical" flexItem sx={{ mx: 0.5 }}/>)}
        {onLeagueClick && (<Typography onClick={onLeagueClick} sx={{
                fontSize: '0.75rem',
                color: 'primary.main',
                fontWeight: 600,
                cursor: 'pointer',
                '&:hover': { textDecoration: 'underline' },
            }}>
            View League
          </Typography>)}
      </Box>

      <Box>
        {league.matches.map((match, index) => (<Box key={match.id} onClick={() => onMatchClick?.(match.id)} sx={{ cursor: onMatchClick ? 'pointer' : 'default' }}>
            <MatchCard match={match}/>
            {index < league.matches.length - 1 && (<Divider sx={{ mx: 2.5, borderColor: 'divider' }}/>)}
          </Box>))}
      </Box>
    </Box>);
}
