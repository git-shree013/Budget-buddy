const mongoose = require('mongoose');

const CategoryRuleSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  pattern: { type: String, required: true },
  category: { type: String, required: true },
  active: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('CategoryRule', CategoryRuleSchema);
