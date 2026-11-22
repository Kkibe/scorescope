import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Avatar from '@mui/material/Avatar';
function formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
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
function getCategoryColor(category) {
    return CATEGORY_COLORS[category] ?? '#607d8b';
}
export default function BlogCard({ post, featured = false, onClick }) {
    const categoryColor = getCategoryColor(post.category);
    if (featured) {
        return (<Card sx={{
                height: '100%',
                position: 'relative',
                overflow: 'hidden',
                borderRadius: 3,
                bgcolor: 'background.paper',
            }}>
        <CardActionArea onClick={onClick} sx={{ height: '100%' }}>
          <Box sx={{
                position: 'relative',
                height: { xs: 220, md: 320 },
                overflow: 'hidden',
            }}>
            {post.image_url ? (<Box component="img" src={post.image_url} alt={post.title} sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.4s ease',
                    '&:hover': { transform: 'scale(1.03)' },
                }}/>) : (<Box sx={{
                    height: '100%',
                    bgcolor: 'rgba(0, 200, 83, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}>
                <Typography sx={{ fontSize: '4rem' }}>⚽</Typography>
              </Box>)}
            <Box sx={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(0deg, rgba(8,12,20,0.95) 0%, rgba(8,12,20,0.4) 60%, transparent 100%)',
            }}/>
            <Box sx={{ position: 'absolute', bottom: 0, left: 0, right: 0, p: 2.5 }}>
              <Chip label={post.category} size="small" sx={{
                bgcolor: `${categoryColor}25`,
                color: categoryColor,
                border: `1px solid ${categoryColor}50`,
                fontWeight: 700,
                fontSize: '0.7rem',
                mb: 1.5,
            }}/>
              <Typography variant="h5" sx={{
                fontWeight: 800,
                color: '#fff',
                lineHeight: 1.3,
                mb: 1,
                textShadow: '0 2px 8px rgba(0,0,0,0.5)',
            }}>
                {post.title}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Avatar sx={{ width: 24, height: 24, bgcolor: 'primary.main', fontSize: '0.7rem', color: '#000', fontWeight: 700 }}>
                  {post.author[0]}
                </Avatar>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}>
                  {post.author}
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.4)' }}>
                  · {formatDate(post.created_at)}
                </Typography>
              </Box>
            </Box>
          </Box>
        </CardActionArea>
      </Card>);
    }
    return (<Card sx={{ height: '100%', borderRadius: 3, bgcolor: 'background.paper', overflow: 'hidden' }}>
      <CardActionArea onClick={onClick} sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}>
        <Box sx={{
            height: 160,
            overflow: 'hidden',
            position: 'relative',
            flexShrink: 0,
        }}>
          {post.image_url ? (<Box component="img" src={post.image_url} alt={post.title} sx={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.4s ease',
                '&:hover': { transform: 'scale(1.05)' },
            }}/>) : (<Box sx={{
                height: '100%',
                bgcolor: 'rgba(0, 200, 83, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
            }}>
              <Typography sx={{ fontSize: '2.5rem' }}>⚽</Typography>
            </Box>)}
        </Box>
        <CardContent sx={{ flex: 1, p: 2.5 }}>
          <Chip label={post.category} size="small" sx={{
            bgcolor: `${categoryColor}20`,
            color: categoryColor,
            border: `1px solid ${categoryColor}40`,
            fontWeight: 700,
            fontSize: '0.65rem',
            height: 20,
            mb: 1.5,
        }}/>
          <Typography variant="subtitle1" sx={{
            fontWeight: 700,
            color: 'text.primary',
            lineHeight: 1.4,
            mb: 1,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
        }}>
            {post.title}
          </Typography>
          <Typography variant="body2" sx={{
            color: 'text.secondary',
            lineHeight: 1.6,
            mb: 2,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
        }}>
            {post.excerpt}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 'auto' }}>
            <Avatar sx={{ width: 22, height: 22, bgcolor: 'primary.main', fontSize: '0.65rem', color: '#000', fontWeight: 700 }}>
              {post.author[0]}
            </Avatar>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
              {post.author}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.disabled', ml: 'auto' }}>
              {formatDate(post.created_at)}
            </Typography>
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>);
}
