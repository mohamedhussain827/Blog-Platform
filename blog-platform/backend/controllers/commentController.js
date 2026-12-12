const Blog = require('../models/Blog');
const Comment = require('../models/Comment');
const body = (req) => (typeof req.body.content === 'string' ? req.body.content.trim() : '');

exports.list = async (req, res, next) => {
  try {
    res.json(await Comment.find({ blog: req.params.id }).populate('author', 'name').sort({ createdAt: -1 }));
  } catch (e) { next(e); }
};
exports.create = async (req, res, next) => {
  try {
    if (!(await Blog.exists({ _id: req.params.id }))) return res.status(404).json({ message: 'Blog not found' });
    const content = body(req);
    if (!content) return res.status(400).json({ message: 'Comment cannot be empty' });
    const c = await Comment.create({ content, author: req.user._id, blog: req.params.id });
    res.status(201).json(await c.populate('author', 'name'));
  } catch (e) { next(e); }
};
exports.update = async (req, res, next) => {
  try {
    const c = await Comment.findById(req.params.id);
    if (!c) return res.status(404).json({ message: 'Comment not found' });
    if (!c.author.equals(req.user._id)) return res.status(403).json({ message: 'You can only edit your own comments' });
    const content = body(req);
    if (!content) return res.status(400).json({ message: 'Comment cannot be empty' });
    c.content = content; await c.save();
    res.json(await c.populate('author', 'name'));
  } catch (e) { next(e); }
};
exports.remove = async (req, res, next) => {
  try {
    const c = await Comment.findById(req.params.id);
    if (!c) return res.status(404).json({ message: 'Comment not found' });
    if (!c.author.equals(req.user._id)) return res.status(403).json({ message: 'You can only delete your own comments' });
    await c.deleteOne();
    res.json({ message: 'Comment deleted' });
  } catch (e) { next(e); }
};
