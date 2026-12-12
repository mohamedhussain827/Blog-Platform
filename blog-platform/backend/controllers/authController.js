const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const sign = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
const pub = (u) => ({ id: u._id, name: u.name, email: u.email, createdAt: u.createdAt });
const str = (v) => (typeof v === 'string' ? v.trim() : '');

exports.register = async (req, res, next) => {
  try {
    const name = str(req.body.name), email = str(req.body.email).toLowerCase(), password = str(req.body.password);
    if (name.length < 2) return res.status(400).json({ message: 'Name must be at least 2 characters' });
    if (!/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ message: 'Enter a valid email' });
    if (password.length < 6) return res.status(400).json({ message: 'Password must be at least 6 characters' });
    const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
    res.status(201).json({ token: sign(user._id), user: pub(user) });
  } catch (e) { next(e); }
};
exports.login = async (req, res, next) => {
  try {
    const email = str(req.body.email).toLowerCase(), password = str(req.body.password);
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await bcrypt.compare(password, user.password)))
      return res.status(401).json({ message: 'Invalid email or password' });
    res.json({ token: sign(user._id), user: pub(user) });
  } catch (e) { next(e); }
};
exports.me = (req, res) => res.json({ user: pub(req.user) });
