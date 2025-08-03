import React from 'react';
import Post from './Post';

const Feed = ({ posts, onLike, onComment }) => (
  <div>{posts.map(p => (
    <Post key={p._id} post={p} onLike={onLike} onComment={onComment} />
  ))}</div>
);

export default Feed;
