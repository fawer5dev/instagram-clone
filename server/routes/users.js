const express = require('express');
const router = express.Router();
const {
  getUser,
  updateUser,
  updateProfilePicture,
  followUser,
  unfollowUser,
  getFollowers,
  getFollowing,
  searchUsers
} = require('../controllers/userController');
const { getUserPosts } = require('../controllers/postController');
const { protect, optionalAuth } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Search must come before :id routes
router.get('/search', searchUsers);

router.get('/:id', optionalAuth, getUser);
router.put('/:id', protect, updateUser);
router.put('/:id/picture', protect, upload.single('image'), updateProfilePicture);

router.post('/:id/follow', protect, followUser);
router.delete('/:id/follow', protect, unfollowUser);

router.get('/:id/followers', getFollowers);
router.get('/:id/following', getFollowing);
router.get('/:id/posts', optionalAuth, getUserPosts);

module.exports = router;
