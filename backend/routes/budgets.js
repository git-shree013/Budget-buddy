const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Budget = require('../models/Budget');
const Expense = require('../models/Expense');

router.get('/', auth, async (req, res) => {
  try {
    const budgets = await Budget.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(budgets);
  } catch (error) {
    res.status(500).json({ message: 'Failed to load budgets' });
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const budget = await Budget.create({ ...req.body, user: req.user._id });
    res.status(201).json(budget);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create budget' });
  }
});

router.get('/summary', auth, async (req, res) => {
  try {
    const month = new Date().toISOString().slice(0, 7);
    const budgets = await Budget.find({ user: req.user._id, month });
    const expenses = await Expense.find({ user: req.user._id, date: { $gte: new Date(`${month}-01`) } });

    const summary = budgets.map((budget) => {
      const spent = expenses.filter((item) => item.category === budget.category).reduce((sum, item) => sum + item.amount, 0);
      return {
        ...budget.toObject(),
        spent,
        remaining: budget.monthlyLimit - spent,
        progress: Math.min(100, Math.round((spent / budget.monthlyLimit) * 100)),
      };
    });

    res.json(summary);
  } catch (error) {
    res.status(500).json({ message: 'Failed to compute budget summary' });
  }
});

module.exports = router;
