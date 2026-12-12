const { Schema, model } = require('mongoose');
module.exports = model('Comment', new Schema({
  content: { type: String, required: true, trim: true, maxlength: 1000 },
  author: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  blog: { type: Schema.Types.ObjectId, ref: 'Blog', required: true },
}, { timestamps: true }));
