const r = require('express').Router();
const c = require('../controllers/commentController');
const { protect, validId } = require('../middleware/auth');
r.put('/:id', protect, validId, c.update); r.delete('/:id', protect, validId, c.remove);
module.exports = r;
