import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { fetchPosts } from '../services/api';
import Feed from '../components/Feed';

const Profile = () => {
  const { currentUser } = useAuth();
  const [posts,setPosts] = useState([]);

  useEffect(() => {
    if (currentUser) {
      fetchPosts().then(res => {
        setPosts(res.data.filter(p => p.authorId === currentUser.uid));
      });
    }
  }, [currentUser]);

  return (
    <div>
      <h2>Your Profile</h2>
      <p>Email: {currentUser.email}</p>
      <h3>Your Posts</h3>
      <Feed posts={posts} />
    </div>
  );
};

export default Profile;
