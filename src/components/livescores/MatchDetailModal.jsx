import { useState, useEffect } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { supabase } from '../../lib/supabase';
export default function MatchDetailModal({ match, open, onClose }) {
    const [stats, setStats] = useState(null);
    useEffect(() => {
        if (!open)
            return;
        const fetchStats = async () => {
            const { data } = await supabase.from('match_stats').select('*').eq('match_id', match.id).maybeSingle();
            if (data)
                setStats(data);
        };
        void fetchStats();
    }, [open, match.id]);
    const homePossession = stats?.home_possession ?? 0;
    const awayPossession = stats?.away_possession ?? 0;
    const StatRow = ({ label, home, away }) => (<Box sx={{ display: 'flex', alignItems: 'center', gap: 2, py: 1.5 }}>
      <Box sx={{ flex: 1, textAlign: 'right' }}>
        <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
          {home}
        </Typography>
      </Box>
      <Box sx={{ flex: 1, textAlign: 'center' }}>
        <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
          {label}
        </Typography>
      </Box>
      <Box sx={{ flex: 1, textAlign: 'left' }}>
        <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
          {away}
        </Typography>
      </Box>
    </Box>);
    return (<Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <Box sx={{ position: 'relative', p: 3, pb: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
        <IconButton onClick={onClose} sx={{ position: 'absolute', right: 8, top: 8 }} size="small">
          <CloseIcon />
        </IconButton>

        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
            {match.league}
          </Typography>
          {match.status === 'LIVE' || match.status === 'HT' ? (<Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 700 }}>
              {match.status === 'LIVE' ? `LIVE - ${match.minute}'` : 'HALF TIME'}
            </Typography>) : (<Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {match.startTime}
            </Typography>)}
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Box sx={{ textAlign: 'center', flex: 1 }}>
            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0.5 }}>
              {match.homeTeam.shortName}
            </Typography>
            <Typography sx={{ fontSize: '2.5rem', fontWeight: 800 }}>
              {match.homeTeam.score}
            </Typography>
          </Box>
          <Box sx={{ textAlign: 'center', mx: 1 }}>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>VS</Typography>
          </Box>
          <Box sx={{ textAlign: 'center', flex: 1 }}>
            <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0.5 }}>
              {match.awayTeam.shortName}
            </Typography>
            <Typography sx={{ fontSize: '2.5rem', fontWeight: 800 }}>
              {match.awayTeam.score}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ textAlign: 'center', flex: 1 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
              {match.homeTeam.name}
            </Typography>
          </Box>
          <Box sx={{ textAlign: 'center', flex: 1 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
              {match.awayTeam.name}
            </Typography>
          </Box>
        </Box>
      </Box>

      <DialogContent sx={{ p: 0 }}>
        {stats ? (<Box sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              Match Stats
            </Typography>

            <Grid container spacing={2} sx={{ mb: 3 }}>
              <Grid size={{ xs: 6 }}>
                <Paper sx={{
                p: 2,
                bgcolor: 'rgba(0,200,83,0.05)',
                border: '1px solid rgba(0,200,83,0.2)',
                textAlign: 'center',
            }}>
                  <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0.5 }}>
                    Possession
                  </Typography>
                  <Typography sx={{ fontWeight: 800, fontSize: '1.3rem', color: 'primary.main' }}>
                    {homePossession}%
                  </Typography>
                </Paper>
              </Grid>
              <Grid size={{ xs: 6 }}>
                <Paper sx={{
                p: 2,
                bgcolor: 'rgba(255,145,0,0.05)',
                border: '1px solid rgba(255,145,0,0.2)',
                textAlign: 'center',
            }}>
                  <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0.5 }}>
                    Possession
                  </Typography>
                  <Typography sx={{ fontWeight: 800, fontSize: '1.3rem', color: 'secondary.main' }}>
                    {awayPossession}%
                  </Typography>
                </Paper>
              </Grid>
            </Grid>

            <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
              <Box sx={{ flex: 1, height: 6, bgcolor: 'rgba(0,200,83,0.3)', borderRadius: 1 }}/>
              <Box sx={{ flex: 1, height: 6, bgcolor: 'rgba(255,145,0,0.3)', borderRadius: 1 }}/>
            </Box>

            <Divider sx={{ my: 2 }}/>

            <StatRow label="Shots" home={stats.home_shots} away={stats.away_shots}/>
            <StatRow label="Passes" home={stats.home_passes} away={stats.away_passes}/>
            <StatRow label="Tackles" home={stats.home_tackles} away={stats.away_tackles}/>
          </Box>) : (<Box sx={{ p: 3, textAlign: 'center' }}>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Match stats not available
            </Typography>
          </Box>)}
      </DialogContent>
    </Dialog>);
}
