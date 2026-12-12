const r = require('express').Router();
const b = require('../controllers/blogController');
const c = require('../controllers/commentController');
const { protect, validId } = require('../middleware/auth');
r.get('/', b.list); r.post('/', protect, b.create);
r.get('/:id', validId, b.get); r.put('/:id', protect, validId, b.update); r.delete('/:id', protect, validId, b.remove);
r.get('/:id/comments', validId, c.list); r.post('/:id/comments', protect, validId, c.create);
module.exports = r;
