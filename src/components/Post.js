import React, { useState } from 'react';

const Post = ({ post, onLike, onComment }) => {
  const [text, setText] = useState('');

  return (
    <div className="post">
      <div style={{display:'flex',alignItems:'center'}}>
        <img src={post.avatar || '/default-avatar.png'} alt="avatar" style={{width:40,height:40,borderRadius:'50%',marginRight:10}} />
        <h4>{post.author}</h4>
      </div>
      <p>{post.content}</p>
      <button onClick={() => onLike(post._id)}>Like ({post.likes})</button>
      <div style={{ marginTop: 5 }}>
        <input placeholder="Comment..." value={text} onChange={e => setText(e.target.value)} />
        <button onClick={() => { onComment(post._id, text); setText(''); }}>Comment</button>
      </div>
      {post.comments?.map((c,i) => (
        <div key={i} style={{ paddingLeft: '1rem' }}>
          <img src={c.avatar} alt="avatar" style={{width:20,height:20,borderRadius:'50%'}} />
          <strong>{c.author}</strong>: {c.text}
        </div>
      ))}
    </div>
  );
};

export default Post;
