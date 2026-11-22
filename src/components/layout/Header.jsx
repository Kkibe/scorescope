import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import SportsSoccerIcon from '@mui/icons-material/SportsSoccer';
import ArticleIcon from '@mui/icons-material/Article';
import ShowChartIcon from '@mui/icons-material/ShowChart';
export default function Header({ currentPage, onNavigate }) {
    return (<AppBar position="sticky" elevation={0} sx={{
            bgcolor: 'rgba(8, 12, 20, 0.92)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid',
            borderColor: 'divider',
        }}>
      <Toolbar sx={{ px: { xs: 2, md: 4 }, minHeight: { xs: 64, md: 70 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mr: 4 }}>
          <Box sx={{
            width: 36,
            height: 36,
            borderRadius: 2,
            bgcolor: 'primary.main',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
        }}>
            <SportsSoccerIcon sx={{ color: '#000', fontSize: 22 }}/>
          </Box>
          <Typography variant="h6" sx={{
            fontWeight: 800,
            letterSpacing: '-0.02em',
            color: 'text.primary',
            display: { xs: 'none', sm: 'block' },
        }}>
            FOTBAL
            <Box component="span" sx={{ color: 'primary.main' }}>
              .live
            </Box>
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', gap: 1, flex: 1 }}>
          <Button startIcon={<ShowChartIcon />} onClick={() => onNavigate('scores')} variant={currentPage === 'scores' ? 'contained' : 'text'} color={currentPage === 'scores' ? 'primary' : 'inherit'} sx={{
            px: 2.5,
            py: 1,
            color: currentPage === 'scores' ? '#000' : 'text.secondary',
            '&:hover': { color: currentPage === 'scores' ? '#000' : 'text.primary' },
        }}>
            Live Scores
          </Button>
          <Button startIcon={<ArticleIcon />} onClick={() => onNavigate('blog')} variant={currentPage === 'blog' ? 'contained' : 'text'} color={currentPage === 'blog' ? 'primary' : 'inherit'} sx={{
            px: 2.5,
            py: 1,
            color: currentPage === 'blog' ? '#000' : 'text.secondary',
            '&:hover': { color: currentPage === 'blog' ? '#000' : 'text.primary' },
        }}>
            Blog
          </Button>
        </Box>

        <Box sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            px: 2,
            py: 0.75,
            borderRadius: 2,
            bgcolor: 'rgba(0, 200, 83, 0.1)',
            border: '1px solid',
            borderColor: 'rgba(0, 200, 83, 0.2)',
        }}>
          <Box sx={{
            width: 7,
            height: 7,
            borderRadius: '50%',
            bgcolor: 'primary.main',
            animation: 'pulse 2s infinite',
            '@keyframes pulse': {
                '0%, 100%': { opacity: 1 },
                '50%': { opacity: 0.4 },
            },
        }}/>
          <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: '0.05em' }}>
            LIVE
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>);
}
