import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
function formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString('en-GB', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
}
const CATEGORY_COLORS = {
    'Premier League': '#00c853',
    'Champions League': '#ff9100',
    'Transfers': '#2196f3',
    'Tactics': '#e91e63',
    'Analysis': '#9c27b0',
    'La Liga': '#f44336',
    'Bundesliga': '#ff5722',
    'Serie A': '#009688',
    'General': '#607d8b',
};
export default function BlogPostDetail({ post, onBack }) {
    const categoryColor = CATEGORY_COLORS[post.category] ?? '#607d8b';
    return (<Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Box sx={{
            position: 'relative',
            height: { xs: 260, md: 440 },
            overflow: 'hidden',
            bgcolor: 'rgba(0,200,83,0.05)',
        }}>
        {post.image_url && (<Box component="img" src={post.image_url} alt={post.title} sx={{ width: '100%', height: '100%', objectFit: 'cover' }}/>)}
        <Box sx={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(0deg, rgba(8,12,20,1) 0%, rgba(8,12,20,0.6) 50%, rgba(8,12,20,0.2) 100%)',
        }}/>
        <Container maxWidth="md" sx={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', pb: 4 }}>
          <Button startIcon={<ArrowBackIcon />} onClick={onBack} sx={{
            position: 'absolute',
            top: 24,
            left: { xs: 16, md: 24 },
            color: 'rgba(255,255,255,0.8)',
            bgcolor: 'rgba(0,0,0,0.3)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,0.1)',
            '&:hover': { bgcolor: 'rgba(0,0,0,0.5)', color: '#fff' },
        }}>
            Back to Blog
          </Button>
          <Chip label={post.category} size="small" sx={{
            bgcolor: `${categoryColor}25`,
            color: categoryColor,
            border: `1px solid ${categoryColor}50`,
            fontWeight: 700,
            alignSelf: 'flex-start',
            mb: 1.5,
        }}/>
          <Typography variant="h3" sx={{
            fontWeight: 800,
            color: '#fff',
            lineHeight: 1.2,
            textShadow: '0 2px 20px rgba(0,0,0,0.5)',
            fontSize: { xs: '1.6rem', md: '2.2rem' },
        }}>
            {post.title}
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="md" sx={{ py: 5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
          <Avatar sx={{ width: 44, height: 44, bgcolor: 'primary.main', color: '#000', fontWeight: 800, fontSize: '1.1rem' }}>
            {post.author[0]}
          </Avatar>
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, color: 'text.primary' }}>
              {post.author}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <CalendarTodayIcon sx={{ fontSize: 13, color: 'text.disabled' }}/>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {formatDate(post.created_at)}
              </Typography>
            </Box>
          </Box>
        </Box>

        <Divider sx={{ mb: 4, borderColor: 'divider' }}/>

        <Typography variant="h6" sx={{
            color: 'text.secondary',
            lineHeight: 1.7,
            mb: 4,
            fontWeight: 400,
            fontStyle: 'italic',
            borderLeft: '3px solid',
            borderColor: 'primary.main',
            pl: 2.5,
        }}>
          {post.excerpt}
        </Typography>

        {post.content.replace(/\\n/g, '\n').split('\n\n').filter(Boolean).map((paragraph, i) => {
            if (paragraph.startsWith('#')) {
                return (<Typography key={i} variant="h5" sx={{ fontWeight: 700, color: 'text.primary', mt: 4, mb: 2 }}>
                {paragraph.replace(/^#+\s/, '')}
              </Typography>);
            }
            return (<Typography key={i} variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.85, mb: 2.5, fontSize: '1.05rem' }}>
              {paragraph}
            </Typography>);
        })}
      </Container>
    </Box>);
}
