const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  // TODO (Student): Add the missing fields based on the instructions.md
  // 1. description
  description: { type: String, required: true }, // Add this [cite: 19]
  category: { 
    type: String, 
    required: true, 
    enum: ['Electronics', 'Clothing', 'Food', 'Other'] // Add this [cite: 20]
  },

  
}, { timestamps: true });

module.exports = mongoose.model('Item', itemSchema);
