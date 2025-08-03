import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const PostForm = ({ addPost }) => {
  const [content, setContent] = useState('');
  const {currentUser} = useAuth();

  const handleSubmit = e => {
    e.preventDefault();
    if (!content.trim()) return;
    addPost({
      author: currentUser.displayName || currentUser.email,
      authorId: currentUser.uid,
      avatar: currentUser.photoURL,
      content
    });
    setContent('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <textarea value={content} onChange={e => setContent(e.target.value)} placeholder="What's on your mind?" />
      <button type="submit">Post</button>
    </form>
  );
};

export default PostForm;
