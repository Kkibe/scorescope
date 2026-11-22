import { useState, useEffect, useCallback } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import EditIcon from '@mui/icons-material/Edit';
import { supabase } from '../lib/supabase';
import BlogCard from '../components/blog/BlogCard';
import BlogPostDetail from '../components/blog/BlogPostDetail';
import CreatePostDialog from '../components/blog/CreatePostDialog';
const CATEGORIES = ['All', 'Premier League', 'Champions League', 'La Liga', 'Bundesliga', 'Serie A', 'Transfers', 'Tactics', 'Analysis'];
export default function BlogPage() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedPost, setSelectedPost] = useState(null);
    const [createOpen, setCreateOpen] = useState(false);
    const [activeCategory, setActiveCategory] = useState('All');
    const fetchPosts = useCallback(async () => {
        setLoading(true);
        const query = supabase
            .from('blog_posts')
            .select('*')
            .order('created_at', { ascending: false });
        const { data } = await query;
        if (data)
            setPosts(data);
        setLoading(false);
    }, []);
    useEffect(() => {
        void fetchPosts();
    }, [fetchPosts]);
    function handlePostCreated(post) {
        setPosts(prev => [post, ...prev]);
    }
    if (selectedPost) {
        return <BlogPostDetail post={selectedPost} onBack={() => setSelectedPost(null)}/>;
    }
    const filteredPosts = activeCategory === 'All'
        ? posts
        : posts.filter(p => p.category === activeCategory);
    const featuredPost = filteredPosts[0];
    const remainingPosts = filteredPosts.slice(1);
    return (<Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Box sx={{
            background: 'linear-gradient(180deg, rgba(0,200,83,0.05) 0%, transparent 100%)',
            borderBottom: '1px solid',
            borderColor: 'divider',
        }}>
        <Container maxWidth="lg" sx={{ pt: 4, pb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', mb: 3 }}>
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 800, color: 'text.primary', lineHeight: 1.1 }}>
                Football Blog
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                Tactics, transfers, and the beautiful game
              </Typography>
            </Box>
            <Button variant="contained" color="primary" startIcon={<EditIcon />} onClick={() => setCreateOpen(true)} sx={{ mb: 0.5 }}>
              Write Article
            </Button>
          </Box>

          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            {CATEGORIES.map(cat => (<Chip key={cat} label={cat} onClick={() => setActiveCategory(cat)} variant={activeCategory === cat ? 'filled' : 'outlined'} color={activeCategory === cat ? 'primary' : 'default'} sx={{
                fontWeight: 600,
                fontSize: '0.8rem',
                cursor: 'pointer',
                borderColor: 'rgba(255,255,255,0.1)',
                color: activeCategory === cat ? '#000' : 'text.secondary',
                '&:hover': { borderColor: 'primary.main', color: activeCategory === cat ? '#000' : 'primary.main' },
            }}/>))}
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        {loading ? (<Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
            <CircularProgress color="primary"/>
          </Box>) : filteredPosts.length === 0 ? (<Box sx={{ textAlign: 'center', py: 10 }}>
            <Typography sx={{ fontSize: '3rem', mb: 2 }}>✍️</Typography>
            <Typography variant="h6" sx={{ color: 'text.secondary', mb: 1 }}>No articles yet</Typography>
            <Typography variant="body2" sx={{ color: 'text.disabled', mb: 3 }}>
              Be the first to write about {activeCategory === 'All' ? 'football' : activeCategory}
            </Typography>
            <Button variant="contained" color="primary" startIcon={<EditIcon />} onClick={() => setCreateOpen(true)}>
              Write the First Article
            </Button>
          </Box>) : (<Grid container spacing={3}>
            {featuredPost && (<Grid size={{ xs: 12, md: 8 }}>
                <BlogCard post={featuredPost} featured onClick={() => setSelectedPost(featuredPost)}/>
              </Grid>)}
            {remainingPosts.slice(0, 1).map(post => (<Grid key={post.id} size={{ xs: 12, md: 4 }}>
                <BlogCard post={post} onClick={() => setSelectedPost(post)}/>
              </Grid>))}
            {remainingPosts.slice(1).map(post => (<Grid key={post.id} size={{ xs: 12, sm: 6, md: 4 }}>
                <BlogCard post={post} onClick={() => setSelectedPost(post)}/>
              </Grid>))}
          </Grid>)}
      </Container>

      <CreatePostDialog open={createOpen} onClose={() => setCreateOpen(false)} onCreated={handlePostCreated}/>
    </Box>);
}
