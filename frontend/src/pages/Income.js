import React, { useEffect, useState } from 'react';
import { Container, Card, CardContent, Typography, Box, Button, TextField, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Dialog, DialogTitle, DialogContent, DialogActions, Stack, MenuItem, Chip, IconButton } from '@mui/material';
import { Delete as DeleteIcon, Edit as EditIcon } from '@mui/icons-material/';
import { createIncome, deleteIncome, getIncome, updateIncome } from '../services/expenseService';

const defaultForm = { amount: '', description: '', sourceType: 'Salary', category: 'Salary', paymentMethod: 'Bank Transfer', notes: '', recurring: false };

export default function Income() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState(defaultForm);
  const [editingId, setEditingId] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchIncome(); }, []);

  const fetchIncome = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await getIncome(token);
      setList(res.data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const submit = async () => {
    try {
      const token = localStorage.getItem('token');
      const payload = { ...form, amount: Number(form.amount) };
      if (editingId) {
        await updateIncome(token, editingId, payload);
      } else {
        await createIncome(token, payload);
      }
      setForm(defaultForm);
      setEditingId(null);
      setOpenDialog(false);
      fetchIncome();
    } catch (error) {
      console.error(error);
    }
  };

  const removeIncome = async (id) => {
    try {
      const token = localStorage.getItem('token');
      await deleteIncome(token, id);
      fetchIncome();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="overline" color="primary" sx={{ fontWeight: 700, letterSpacing: 1.8 }}>INCOME FLOW</Typography>
          <Typography variant="h4" sx={{ fontWeight: 800 }}>Income Management</Typography>
        </Box>
        <Button variant="contained" onClick={() => { setForm(defaultForm); setEditingId(null); setOpenDialog(true); }}>Add Income</Button>
      </Box>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editingId ? 'Edit Income' : 'Add Income'}</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <TextField fullWidth label="Amount" type="number" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} margin="normal" required />
          <TextField fullWidth label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} margin="normal" required />
          <TextField select fullWidth label="Source" value={form.sourceType} onChange={(e) => setForm({ ...form, sourceType: e.target.value })} margin="normal">
            <MenuItem value="Salary">Salary</MenuItem><MenuItem value="Business">Business</MenuItem><MenuItem value="Freelancing">Freelancing</MenuItem><MenuItem value="Investment">Investment</MenuItem><MenuItem value="Gift">Gift</MenuItem><MenuItem value="Other">Other</MenuItem>
          </TextField>
          <TextField fullWidth label="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} margin="normal" />
          <TextField select fullWidth label="Payment Method" value={form.paymentMethod} onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })} margin="normal">
            <MenuItem value="Bank Transfer">Bank Transfer</MenuItem><MenuItem value="Cash">Cash</MenuItem><MenuItem value="UPI">UPI</MenuItem>
          </TextField>
          <TextField fullWidth label="Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} margin="normal" multiline minRows={3} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={submit} variant="contained">Save</Button>
        </DialogActions>
      </Dialog>

      <Card sx={{ borderRadius: 4 }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Date</TableCell><TableCell>Description</TableCell><TableCell>Source</TableCell><TableCell>Amount</TableCell><TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {list.map((item) => (
                <TableRow key={item._id} hover>
                  <TableCell>{new Date(item.date).toLocaleDateString()}</TableCell>
                  <TableCell>{item.description}</TableCell>
                  <TableCell><Chip label={item.sourceType} size="small" color="success" variant="outlined" /></TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#0f766e' }}>${item.amount}</TableCell>
                  <TableCell>
                    <IconButton size="small" onClick={() => { setForm({ amount: item.amount, description: item.description, sourceType: item.sourceType, category: item.category, paymentMethod: item.paymentMethod, notes: item.notes, recurring: Boolean(item.recurring) }); setEditingId(item._id); setOpenDialog(true); }} color="primary"><EditIcon /></IconButton>
                    <IconButton size="small" onClick={() => removeIncome(item._id)} color="error"><DeleteIcon /></IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Container>
  );
}
