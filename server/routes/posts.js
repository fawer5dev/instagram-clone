const express = require('express');
const router = express.Router();
const {
  createPost,
  getFeed,
  getExplore,
  getPost,
  deletePost,
  likePost,
  unlikePost
} = require('../controllers/postController');
const { protect, optionalAuth } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', protect, getFeed);
router.post('/', protect, upload.single('image'), createPost);
router.get('/explore', optionalAuth, getExplore);

router.get('/:id', optionalAuth, getPost);
router.delete('/:id', protect, deletePost);

router.post('/:id/like', protect, likePost);
router.delete('/:id/like', protect, unlikePost);

module.exports = router;
