import React, { useEffect, useMemo, useState } from 'react';
import {
  Container,
  Card,
  CardContent,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  CircularProgress,
  Typography,
  Stack,
  IconButton,
  Chip,
  InputAdornment,
  MenuItem,
} from '@mui/material';
import { Delete as DeleteIcon, Edit as EditIcon, Download as DownloadIcon, Upload as UploadIcon, Search as SearchIcon } from '@mui/icons-material/';
import Papa from 'papaparse';
import debounce from 'lodash.debounce';
import api from '../api';

const defaultForm = { amount: '', description: '', category: 'General', paymentMethod: 'Card', notes: '', recurring: false };

export default function Expenses() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState(defaultForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [categoryHint, setCategoryHint] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => { fetchExpenses(); }, []);

  const fetchExpenses = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await api.get('/expenses', { headers: { Authorization: `Bearer ${token}` } });
      setList(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!form.description) return;
    const call = debounce(async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await api.post('/expenses/autocategorize', { description: form.description, amount: Number(form.amount || 0) }, { headers: { Authorization: `Bearer ${token}` } });
        if (res.data?.category) {
          setCategoryHint(`Suggested: ${res.data.category}`);
          setForm((f) => ({ ...f, category: res.data.category }));
        }
      } catch (err) {
        console.error(err);
      }
    }, 600);
    call();
    return () => call.cancel && call.cancel();
  }, [form.description]);

  const filteredList = useMemo(() => list.filter((item) => `${item.description} ${item.category} ${item.paymentMethod}`.toLowerCase().includes(search.toLowerCase())), [list, search]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const payload = { ...form, amount: Number(form.amount) };
      if (editingId) {
        await api.put(`/expenses/${editingId}`, payload, { headers: { Authorization: `Bearer ${token}` } });
        setEditingId(null);
      } else {
        await api.post('/expenses', payload, { headers: { Authorization: `Bearer ${token}` } });
      }
      setForm(defaultForm);
      setCategoryHint('');
      setOpenDialog(false);
      fetchExpenses();
    } catch (err) {
      alert('Error saving');
    }
  };

  const deleteExpense = async (id) => {
    if (!window.confirm('Delete this expense?')) return;
    try {
      const token = localStorage.getItem('token');
      await api.delete(`/expenses/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      setList((s) => s.filter((e) => e._id !== id));
    } catch (err) {
      alert('Error deleting');
    }
  };

  const editExpense = (exp) => {
    setForm({ amount: exp.amount, description: exp.description || '', category: exp.category || 'General', paymentMethod: exp.paymentMethod || 'Card', notes: exp.notes || '', recurring: Boolean(exp.recurring) });
    setEditingId(exp._id);
    setOpenDialog(true);
  };

  const importCSV = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    Papa.parse(file, { header: true, complete: async (results) => {
      try {
        const token = localStorage.getItem('token');
        for (const row of results.data) {
          if (row.amount && row.category) {
            await api.post('/expenses', { amount: Number(row.amount), description: row.description, category: row.category }, { headers: { Authorization: `Bearer ${token}` } });
          }
        }
        fetchExpenses();
        alert('Imported successfully!');
      } catch (err) {
        alert('Import failed');
      }
    }});
  };

  const exportCSV = () => {
    const csv = Papa.unparse(list.map((e) => ({ amount: e.amount, category: e.category, description: e.description, date: e.date, paymentMethod: e.paymentMethod })));
    const link = document.createElement('a');
    link.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv);
    link.download = 'expenses.csv';
    link.click();
  };

  if (loading) return <CircularProgress sx={{ mt: 4 }} />;

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="overline" color="primary" sx={{ fontWeight: 700, letterSpacing: 1.8 }}>TRANSACTION CENTER</Typography>
          <Typography variant="h4" sx={{ fontWeight: 800 }}>Expense Management</Typography>
        </Box>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
          <Button variant="contained" onClick={() => { setForm(defaultForm); setEditingId(null); setCategoryHint(''); setOpenDialog(true); }}>Add Expense</Button>
          <Button variant="outlined" startIcon={<DownloadIcon />} onClick={exportCSV}>Export CSV</Button>
          <Button variant="outlined" startIcon={<UploadIcon />} component="label">Import CSV<input hidden accept=".csv" type="file" onChange={importCSV} /></Button>
        </Stack>
      </Box>

      <Card sx={{ mb: 3, borderRadius: 4 }}>
        <CardContent>
          <TextField fullWidth label="Search expenses" value={search} onChange={(e) => setSearch(e.target.value)} InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> }} />
        </CardContent>
      </Card>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editingId ? 'Edit Expense' : 'Add New Expense'}</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <TextField fullWidth label="Amount" type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} margin="normal" required />
          <TextField fullWidth label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} margin="normal" helperText={categoryHint} />
          <TextField fullWidth label="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} margin="normal" />
          <TextField select fullWidth label="Payment Method" value={form.paymentMethod} onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })} margin="normal">
            <MenuItem value="Card">Card</MenuItem><MenuItem value="Cash">Cash</MenuItem><MenuItem value="Bank Transfer">Bank Transfer</MenuItem><MenuItem value="UPI">UPI</MenuItem>
          </TextField>
          <TextField fullWidth label="Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} margin="normal" multiline minRows={3} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={submit} variant="contained">{editingId ? 'Update' : 'Add'}</Button>
        </DialogActions>
      </Dialog>

      <TableContainer component={Card} sx={{ borderRadius: 4 }}>
        <Table>
          <TableHead sx={{ backgroundColor: '#f8fafc' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>Date</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Description</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Category</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Method</TableCell>
              <TableCell align="right" sx={{ fontWeight: 700 }}>Amount</TableCell>
              <TableCell align="center" sx={{ fontWeight: 700 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredList.map((e) => (
              <TableRow key={e._id} hover>
                <TableCell>{new Date(e.date).toLocaleDateString()}</TableCell>
                <TableCell>{e.description || '-'}</TableCell>
                <TableCell><Chip label={e.category} size="small" color="primary" variant="outlined" /></TableCell>
                <TableCell>{e.paymentMethod || 'Card'}</TableCell>
                <TableCell align="right" sx={{ fontWeight: 700, color: '#dc2626' }}>${e.amount}</TableCell>
                <TableCell align="center">
                  <IconButton size="small" onClick={() => editExpense(e)} color="primary"><EditIcon /></IconButton>
                  <IconButton size="small" onClick={() => deleteExpense(e._id)} color="error"><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
}

