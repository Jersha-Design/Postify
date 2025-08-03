const mongoose = require('mongoose');
const postSchema = new mongoose.Schema({
  author: String,
  authorId: String,
  avatar: String,
  content: String,
  timestamp: { type: Date, default: Date.now },
  likes: { type: Number, default: 0 },
  comments: [{
    text: String,
    author: String,
    avatar: String,
    timestamp: { type: Date, default: Date.now }
  }]
});
module.exports = mongoose.model('Post', postSchema);
