const mongoose = require('mongoose');
const BidSchema = new mongoose.Schema({
  item: { type: mongoose.Schema.Types.ObjectId, ref: 'Item' },
  bidder: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  amount: Number
}, { timestamps: true });
module.exports = mongoose.model('Bid', BidSchema);