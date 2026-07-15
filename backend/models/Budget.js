const mongoose = require('mongoose');

const BudgetSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  category: { type: String, required: true },
  monthlyLimit: { type: Number, required: true },
  currency: { type: String, default: 'USD' },
  month: { type: String, required: true },
  alertThreshold: { type: Number, default: 80 },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Budget', BudgetSchema);
