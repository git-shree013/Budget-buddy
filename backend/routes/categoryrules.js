const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const CategoryRule = require('../models/CategoryRule');

// Create rule
router.post('/', auth, async (req, res) => {
  try {
    const { pattern, category } = req.body;
    const rule = new CategoryRule({ user: req.user.id, pattern, category });
    await rule.save();
    res.json(rule);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Get all rules
router.get('/', auth, async (req, res) => {
  try {
    const rules = await CategoryRule.find({ user: req.user.id });
    res.json(rules);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Update rule
router.put('/:id', auth, async (req, res) => {
  try {
    let rule = await CategoryRule.findById(req.params.id);
    if (!rule || rule.user.toString() !== req.user.id) return res.status(404).json({ message: 'Not found' });
    Object.assign(rule, req.body);
    await rule.save();
    res.json(rule);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Delete rule
router.delete('/:id', auth, async (req, res) => {
  try {
    const rule = await CategoryRule.findById(req.params.id);
    if (!rule || rule.user.toString() !== req.user.id) return res.status(404).json({ message: 'Not found' });
    await CategoryRule.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

module.exports = router;
