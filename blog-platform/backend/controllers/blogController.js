const Blog = require('../models/Blog');
const Comment = require('../models/Comment');
const str = (v) => (typeof v === 'string' ? v.trim() : '');
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const fields = (b) => ({
  title: str(b.title), description: str(b.description), content: str(b.content),
  category: str(b.category) || 'General', coverImage: str(b.coverImage),
});
const check = (f) => (!f.title ? 'Title is required' : !f.content ? 'Content is required' : null);

exports.list = async (req, res, next) => {
  try {
    const { q, category, sort, author } = req.query, filter = {};
    if (typeof q === 'string' && q.trim()) {
      const r = new RegExp(esc(q.trim()), 'i');
      filter.$or = [{ title: r }, { content: r }, { description: r }];
    }
    if (typeof category === 'string' && category) filter.category = category;
    if (typeof author === 'string' && /^[a-f\d]{24}$/i.test(author)) filter.author = author;
    const blogs = await Blog.find(filter).populate('author', 'name')
      .sort({ createdAt: sort === 'oldest' ? 1 : -1 });
    res.json(blogs);
  } catch (e) { next(e); }
};
exports.get = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id).populate('author', 'name email');
    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    res.json(blog);
  } catch (e) { next(e); }
};
exports.create = async (req, res, next) => {
  try {
    const f = fields(req.body), err = check(f);
    if (err) return res.status(400).json({ message: err });
    const blog = await Blog.create({ ...f, author: req.user._id });
    res.status(201).json(blog);
  } catch (e) { next(e); }
};
exports.update = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    if (!blog.author.equals(req.user._id)) return res.status(403).json({ message: 'You can only edit your own posts' });
    const f = fields(req.body), err = check(f);
    if (err) return res.status(400).json({ message: err });
    Object.assign(blog, f);
    await blog.save();
    res.json(blog);
  } catch (e) { next(e); }
};
exports.remove = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    if (!blog.author.equals(req.user._id)) return res.status(403).json({ message: 'You can only delete your own posts' });
    await Comment.deleteMany({ blog: blog._id });
    await blog.deleteOne();
    res.json({ message: 'Blog deleted' });
  } catch (e) { next(e); }
};
