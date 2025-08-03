const express = require('express'), mongoose = require('mongoose'), cors = require('cors'),
      http = require('http'), { Server } = require('socket.io'),
      Post = require('./models/Post');

const app = express(), server = http.createServer(app),
      io = new Server(server, { cors: { origin: '*' } });

mongoose.connect('mongodb://127.0.0.1:27017/socialMediaApp', {
  useNewUrlParser: true, useUnifiedTopology: true
}).then(() => console.log('MongoDB connected'));

app.use(cors()); app.use(express.json());

io.on('connection', socket => {
  console.log('User connected', socket.id);
  socket.on('disconnect', () => console.log('User disconnected', socket.id));
});

app.get('/posts', async (req, res) => {
  const posts = await Post.find().sort({ timestamp: -1 });
  res.json(posts);
});

app.post('/posts', async (req, res) => {
  const p = new Post(req.body);
  await p.save();
  io.emit('new-post', p);
  res.status(201).json(p);
});

app.post('/posts/:id/like', async (req, res) => {
  const p = await Post.findById(req.params.id);
  p.likes++; await p.save();
  io.emit('like-post', p);
  res.json(p);
});

app.post('/posts/:id/comments', async (req, res) => {
  const p = await Post.findById(req.params.id);
  p.comments.push(req.body);
  await p.save();
  io.emit('comment-post', p);
  res.json(p);
});

server.listen(5000, () => console.log('Server running on http://localhost:5000'));
