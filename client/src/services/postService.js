import api from './api';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const postService = {
  async createPost(file, caption = '') {
    const formData = new FormData();
    formData.append('image', file);
    formData.append('caption', caption);
    const response = await api.post('/posts', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  },

  async getFeed(page = 1, limit = 10) {
    const response = await api.get(`/posts?page=${page}&limit=${limit}`);
    return response.data;
  },

  async getExplore(page = 1, limit = 20) {
    const response = await api.get(`/posts/explore?page=${page}&limit=${limit}`);
    return response.data;
  },

  async getPost(id) {
    const response = await api.get(`/posts/${id}`);
    return response.data;
  },

  async deletePost(id) {
    const response = await api.delete(`/posts/${id}`);
    return response.data;
  },

  async likePost(id) {
    const response = await api.post(`/posts/${id}/like`);
    return response.data;
  },

  async unlikePost(id) {
    const response = await api.delete(`/posts/${id}/like`);
    return response.data;
  },

  getImageUrl(imageId) {
    if (!imageId) return null;
    return `${API_URL}/images/${imageId}`;
  }
};
