const express = require('express');
const jwt = require('jsonwebtoken');
const Bid = require('../models/Bid');
const Item = require('../models/Item');
const router = express.Router();

const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ msg: 'No token' });
  try { req.user = jwt.verify(token, process.env.JWT_SECRET); next(); }
  catch { return res.status(401).json({ msg: 'Invalid token' }); }
};

router.get('/:itemId', async (req, res) => {
  const bids = await Bid.find({ item: req.params.itemId }).populate('bidder', 'name').sort({ amount: -1 });
  res.json(bids);
});

router.post('/', auth, async (req, res) => {
  const { itemId, amount } = req.body;
  const item = await Item.findById(itemId);
  if (amount <= item.currentPrice) return res.status(400).json({ msg: 'Bid must be higher than current price' });
  const bid = await Bid.create({ item: itemId, bidder: req.user.id, amount });
  item.currentPrice = amount;
  await item.save();
  res.json(bid);
});

module.exports = router;