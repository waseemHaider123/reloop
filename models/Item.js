const mongoose = require('mongoose');
const ItemSchema = new mongoose.Schema({
  title: String,
  description: String,
  category: String,
  condition: String,
  startingPrice: Number,
  currentPrice: Number,
  image: String,
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  endTime: Date,
  status: { type: String, default: 'active' }
}, { timestamps: true });
module.exports = mongoose.model('Item', ItemSchema);