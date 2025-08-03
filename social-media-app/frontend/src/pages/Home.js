import React, { useState, useEffect } from 'react';
import PostForm from '../components/PostForm';
import Feed from '../components/Feed';

const Home = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const storedPosts = JSON.parse(localStorage.getItem('posts')) || [];
    setPosts(storedPosts);
  }, []);

  const addPost = (post) => {
    const updatedPosts = [post, ...posts];
    setPosts(updatedPosts);
    localStorage.setItem('posts', JSON.stringify(updatedPosts));
  };

  return (
    <div>
      <h2>Home Feed</h2>
      <PostForm addPost={addPost} />
      <Feed posts={posts} />
    </div>
  );
};

export default Home;