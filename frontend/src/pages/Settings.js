import React, { useEffect, useState } from 'react';
import { Container, Card, CardContent, Typography, TextField, Button, Box, List, ListItem, ListItemText, IconButton, Dialog, DialogTitle, DialogContent, DialogActions, Alert, Stack, MenuItem, Grid } from '@mui/material';
import { Delete as DeleteIcon } from '@mui/icons-material/';
import api from '../api';
import { useAuth } from '../context/AuthContext';

export default function Settings() {
  const { user } = useAuth();
  const [rules, setRules] = useState([]);
  const [form, setForm] = useState({ pattern: '', category: '' });
  const [openDialog, setOpenDialog] = useState(false);
  const [profile, setProfile] = useState({ name: user?.name || '', currency: 'USD', theme: localStorage.getItem('themePreference') || 'light' });

  useEffect(() => { fetchRules(); }, []);

  useEffect(() => {
    if (user) setProfile((p) => ({ ...p, name: user.name || '' }));
    const savedTheme = localStorage.getItem('themePreference') || 'light';
    setProfile((p) => ({ ...p, theme: savedTheme }));
  }, [user]);

  const fetchRules = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await api.get('/categoryrules', { headers: { Authorization: `Bearer ${token}` } });
      setRules(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const savePreferences = () => {
    localStorage.setItem('themePreference', profile.theme || 'light');
    window.dispatchEvent(new Event('theme:changed'));
    alert('Preferences saved!');
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await api.post('/categoryrules', form, { headers: { Authorization: `Bearer ${token}` } });
      setForm({ pattern: '', category: '' });
      setOpenDialog(false);
      fetchRules();
      alert('Rule added!');
    } catch (err) {
      alert('Error adding rule');
    }
  };

  const deleteRule = async (id) => {
    if (!window.confirm('Delete this rule?')) return;
    try {
      const token = localStorage.getItem('token');
      await api.delete(`/categoryrules/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      fetchRules();
    } catch (err) {
      alert('Error deleting rule');
    }
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Typography variant="overline" color="primary" sx={{ fontWeight: 700, letterSpacing: 1.8 }}>PREFERENCES</Typography>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 800 }}>Settings</Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 4 }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>Profile Preferences</Typography>
              <Stack spacing={2}>
                <TextField fullWidth label="Name" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
                <TextField select fullWidth label="Currency" value={profile.currency} onChange={(e) => setProfile({ ...profile, currency: e.target.value })}> <MenuItem value="USD">USD</MenuItem><MenuItem value="EUR">EUR</MenuItem><MenuItem value="INR">INR</MenuItem></TextField>
                <TextField select fullWidth label="Theme" value={profile.theme} onChange={(e) => setProfile({ ...profile, theme: e.target.value })}> <MenuItem value="light">Light</MenuItem><MenuItem value="dark">Dark</MenuItem></TextField>
                <Button variant="contained" onClick={savePreferences}>Save Preferences</Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 4 }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>Category Rules</Typography>
              <Alert severity="info" sx={{ mb: 2 }}>Create regex-based rules to auto-categorize expenses.</Alert>
              <Button variant="contained" onClick={() => setOpenDialog(true)} sx={{ mb: 2 }}>Add Rule</Button>
              <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
                <DialogTitle>Add Category Rule</DialogTitle>
                <DialogContent sx={{ pt: 2 }}>
                  <TextField fullWidth label="Pattern (regex)" value={form.pattern} onChange={(e) => setForm({ ...form, pattern: e.target.value })} margin="normal" required />
                  <TextField fullWidth label="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} margin="normal" required />
                </DialogContent>
                <DialogActions>
                  <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
                  <Button onClick={submit} variant="contained">Add Rule</Button>
                </DialogActions>
              </Dialog>
              <List>{rules.length === 0 ? <Typography variant="body2" color="text.secondary" sx={{ p: 2 }}>No rules yet.</Typography> : rules.map((r) => <ListItem key={r._id} secondaryAction={<IconButton edge="end" onClick={() => deleteRule(r._id)} color="error"><DeleteIcon /></IconButton>}><ListItemText primary={`Pattern: ${r.pattern}`} secondary={`Category: ${r.category}`} /></ListItem>)}</List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}
