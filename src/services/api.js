import axios from 'axios';
const API = axios.create({ baseURL: 'http://localhost:5000' });
export const fetchPosts = () => API.get('/posts');
export const createPost = data => API.post('/posts', data);
export const likePost = id => API.post(`/posts/${id}/like`);
export const commentPost = (id, comment) => API.post(`/posts/${id}/comments`, comment);
