import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import PostForm from '../components/PostForm';
import Feed from '../components/Feed';
import { fetchPosts, createPost, likePost, commentPost } from '../services/api';
import socket from '../socket';

const Home = () => {
  const [posts,setPosts] = useState([]);
  const { currentUser } = useAuth();

  useEffect(() => {
    fetchPosts().then(res => setPosts(res.data));

    socket.on('new-post', post => setPosts(prev => [post,...prev]));
    socket.on('like-post', post => setPosts(prev => prev.map(p => p._id===post._id? post : p)));
    socket.on('comment-post', post => setPosts(prev => prev.map(p => p._id===post._id? post : p)));

    return () => {
      socket.off('new-post');
      socket.off('like-post');
      socket.off('comment-post');
    };
  }, []);

  return (
    <div>
      <h2>Home Feed</h2>
      {currentUser ? <PostForm addPost={createPost} /> : <p>Please login to post</p>}
      <Feed
        posts={posts}
        onLike={id => likePost(id)}
        onComment={(id,text) => commentPost(id,{ author: currentUser.email, avatar: currentUser.photoURL, text })}
      />
    </div>
  );
};

export default Home;
