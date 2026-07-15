const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Expense = require('../models/Expense');
const CategoryRule = require('../models/CategoryRule');
const fetch = global.fetch || require('node-fetch');

// Create expense
router.post('/', auth, async (req, res) => {
  try {
    const data = { ...req.body, user: req.user.id };
    const exp = new Expense(data);
    await exp.save();
    res.json(exp);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Get all expenses for user
router.get('/', auth, async (req, res) => {
  try {
    const list = await Expense.find({ user: req.user.id }).sort({ date: -1 });
    res.json(list);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Get single expense
router.get('/:id', auth, async (req, res) => {
  try {
    const exp = await Expense.findById(req.params.id);
    if (!exp || exp.user.toString() !== req.user.id) return res.status(404).json({ message: 'Not found' });
    res.json(exp);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Update expense
router.put('/:id', auth, async (req, res) => {
  try {
    let exp = await Expense.findById(req.params.id);
    if (!exp || exp.user.toString() !== req.user.id) return res.status(404).json({ message: 'Not found' });
    Object.assign(exp, req.body);
    await exp.save();
    res.json(exp);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Delete expense
router.delete('/:id', auth, async (req, res) => {
  try {
    const exp = await Expense.findById(req.params.id);
    if (!exp || exp.user.toString() !== req.user.id) return res.status(404).json({ message: 'Not found' });
    await exp.remove();
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

module.exports = router;

// Autocategorize endpoint: uses user rules then heuristics
router.post('/autocategorize', auth, async (req, res) => {
  try {
    const { description = '', amount } = req.body;
    // 1) user-defined rules (regex patterns)
    const rules = await CategoryRule.find({ user: req.user.id, active: true });
    for (const r of rules) {
      try {
        const re = new RegExp(r.pattern, 'i');
        if (re.test(description)) return res.json({ category: r.category, source: 'rule' });
      } catch (e) {
        // ignore invalid regex
      }
    }

    // 2) simple keyword heuristics
    const heuristics = {
      groceries: ['grocery', 'supermarket', 'walmart', 'aldi', 'whole foods', 'costco'],
      transport: ['uber', 'lyft', 'taxi', 'bus', 'train', 'metro', 'transport'],
      restaurant: ['cafe', 'restaurant', 'mcdonald', 'kfc', 'starbucks', 'diner', 'eatery'],
      rent: ['rent', 'apartment', 'landlord'],
      utilities: ['electric', 'water', 'internet', 'utility', 'gas bill']
    };
    const desc = description.toLowerCase();
    for (const cat of Object.keys(heuristics)) {
      for (const kw of heuristics[cat]) {
        if (desc.includes(kw)) return res.json({ category: capitalize(cat), source: 'heuristic' });
      }
    }

    // 3) amount-based heuristics
    if (amount && amount > 500) return res.json({ category: 'Large purchase', source: 'heuristic' });

    return res.json({ category: 'Uncategorized', source: 'fallback' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

// Recurring suggestions: simple frequency-based detector
router.get('/recurring-suggestions', auth, async (req, res) => {
  try {
    // Look back 180 days
    const since = new Date(Date.now() - 1000 * 60 * 60 * 24 * 180);
    const list = await Expense.find({ user: req.user.id, date: { $gte: since } }).sort({ date: 1 });
    // group by key (amount + category)
    const groups = {};
    for (const e of list) {
      const key = `${Math.round(e.amount * 100)}/${e.category}`;
      if (!groups[key]) groups[key] = [];
      groups[key].push(e);
    }
    const suggestions = [];
    for (const key of Object.keys(groups)) {
      const items = groups[key];
      if (items.length < 3) continue;
      // compute average interval
      let totalDays = 0;
      for (let i = 1; i < items.length; i++) {
        const d = (items[i].date - items[i - 1].date) / (1000 * 60 * 60 * 24);
        totalDays += d;
      }
      const avg = totalDays / (items.length - 1);
      if (avg > 24 && avg < 40) { // roughly monthly
        suggestions.push({ amount: items[0].amount, category: items[0].category, occurrences: items.length, avgIntervalDays: Math.round(avg) });
      }
    }
    res.json(suggestions);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Currency convert endpoint using exchangerate.host
router.get('/convert', auth, async (req, res) => {
  try {
    const { from = 'USD', to = 'USD', amount = '1' } = req.query;
    const url = `https://api.exchangerate.host/convert?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&amount=${encodeURIComponent(amount)}`;
    const r = await fetch(url);
    const data = await r.json();
    if (!data || data.result == null) return res.status(502).json({ message: 'Failed to fetch rates' });
    res.json({ from: data.query.from, to: data.query.to, amount: data.query.amount, result: data.result });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});
