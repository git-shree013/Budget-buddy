const mongoose = require('mongoose');

const ExpenseSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  amount: { type: Number, required: true },
  currency: { type: String, default: 'USD' },
  category: { type: String, default: 'Uncategorized' },
  date: { type: Date, default: Date.now },
  description: { type: String, trim: true },
  paymentMethod: { type: String, default: 'Card' },
  notes: { type: String, default: '' },
  tags: [String],
  recurring: { type: Boolean, default: false },
  favorite: { type: Boolean, default: false },
  receiptUrl: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Expense', ExpenseSchema);
