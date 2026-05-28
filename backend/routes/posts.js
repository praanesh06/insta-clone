const express = require('express');
const router = express.Router();
const controller = require('../controllers/postsController');
const { verifyToken } = require('../middleware/authMiddleware');

router.get('/', controller.getAllPosts);
router.get('/:id', controller.getPostById);
router.post('/', verifyToken, controller.createPost);
router.put('/:id', verifyToken, controller.updatePost);
router.delete('/:id', verifyToken, controller.deletePost);

// Like/Unlike post
router.post('/:id/like', verifyToken, controller.likePost);

// Comments
router.post('/:id/comments', verifyToken, controller.addComment);
router.delete('/:id/comments/:commentId', controller.deleteComment);

module.exports = router;
