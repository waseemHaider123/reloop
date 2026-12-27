const express = require('express');
const jwt = require('jsonwebtoken');
const Item = require('../models/Item');
const router = express.Router();

const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ msg: 'No token' });
  try { req.user = jwt.verify(token, process.env.JWT_SECRET); next(); }
  catch { return res.status(401).json({ msg: 'Invalid token' }); }
};

router.get('/', async (req, res) => {
  const items = await Item.find().populate('owner', 'name').sort({ createdAt: -1 });
  res.json(items);
});

router.get('/:id', async (req, res) => {
  const item = await Item.findById(req.params.id).populate('owner', 'name');
  res.json(item);
});

router.post('/', auth, async (req, res) => {
  const item = await Item.create({ ...req.body, owner: req.user.id, currentPrice: req.body.startingPrice });
  res.json(item);
});

module.exports = router;