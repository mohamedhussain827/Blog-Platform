const { Schema, model } = require('mongoose');
module.exports = model('Blog', new Schema({
  title: { type: String, required: true, trim: true, maxlength: 150 },
  description: { type: String, trim: true, maxlength: 300, default: '' },
  content: { type: String, required: true },
  category: { type: String, default: 'General' },
  coverImage: { type: String, default: '' },
  author: { type: Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true }));
