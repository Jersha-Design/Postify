const express = require('express');
const router = express.Router();
const Post = require('../models/Post');

// Create a post
router.post('/', async (req, res) => {
  const post = new Post(req.body);
  await post.save();
  req.app.locals.io.emit('postCreated', post);
  res.status(201).json(post);
});

// Get all posts
router.get('/', async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.json(posts);
});

// Like a post
router.patch('/:id/like', async (req, res) => {
  const post = await Post.findById(req.params.id);
  post.likes += 1;
  await post.save();
  req.app.locals.io.emit('postUpdated', post);
  res.json(post);
});

// Add a comment to a post
router.post('/:id/comment', async (req, res) => {
  const { comment } = req.body;
  const post = await Post.findById(req.params.id);
  post.comments.push(comment);
  await post.save();
  req.app.locals.io.emit('postUpdated', post);
  res.json(post);
});

module.exports = router;
