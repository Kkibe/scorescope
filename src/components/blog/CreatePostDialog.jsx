import { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';
import { supabase } from '../../lib/supabase';
const CATEGORIES = [
    'Premier League', 'Champions League', 'La Liga', 'Bundesliga',
    'Serie A', 'Transfers', 'Tactics', 'Analysis', 'General',
];
export default function CreatePostDialog({ open, onClose, onCreated }) {
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        title: '',
        excerpt: '',
        content: '',
        author: '',
        category: 'General',
        image_url: '',
    });
    function handleChange(e) {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    }
    async function handleSubmit() {
        if (!form.title.trim() || !form.content.trim())
            return;
        setLoading(true);
        const { data, error } = await supabase
            .from('blog_posts')
            .insert([form])
            .select()
            .single();
        setLoading(false);
        if (!error && data) {
            onCreated(data);
            setForm({ title: '', excerpt: '', content: '', author: '', category: 'General', image_url: '' });
            onClose();
        }
    }
    return (<Dialog open={open} onClose={onClose} maxWidth="md" fullWidth PaperProps={{
            sx: {
                bgcolor: 'background.paper',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 3,
            },
        }}>
      <DialogTitle sx={{ pb: 1 }}>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          Write a New Article
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
          Share your football insights with the community
        </Typography>
      </DialogTitle>
      <DialogContent sx={{ pt: 2 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField name="title" label="Article Title" value={form.title} onChange={handleChange} fullWidth required placeholder="e.g. Why Haaland is the Best Striker in the World"/>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField name="author" label="Author Name" value={form.author} onChange={handleChange} fullWidth placeholder="Your name"/>
            <TextField name="category" label="Category" value={form.category} onChange={handleChange} select sx={{ minWidth: 180 }}>
              {CATEGORIES.map(c => (<MenuItem key={c} value={c}>{c}</MenuItem>))}
            </TextField>
          </Box>
          <TextField name="excerpt" label="Short Summary" value={form.excerpt} onChange={handleChange} fullWidth multiline rows={2} placeholder="A brief summary that appears in article listings..."/>
          <TextField name="image_url" label="Image URL (optional)" value={form.image_url} onChange={handleChange} fullWidth placeholder="https://..."/>
          <TextField name="content" label="Article Content" value={form.content} onChange={handleChange} fullWidth required multiline rows={10} placeholder="Write your article here. Separate paragraphs with blank lines..."/>
        </Box>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
        <Button onClick={onClose} color="inherit" sx={{ color: 'text.secondary' }}>
          Cancel
        </Button>
        <Button onClick={handleSubmit} variant="contained" color="primary" disabled={loading || !form.title.trim() || !form.content.trim()} startIcon={loading ? <CircularProgress size={16} color="inherit"/> : null}>
          {loading ? 'Publishing...' : 'Publish Article'}
        </Button>
      </DialogActions>
    </Dialog>);
}
