import api from './api';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const userService = {
  async getUser(idOrUsername) {
    const response = await api.get(`/users/${idOrUsername}`);
    return response.data;
  },

  async updateUser(id, data) {
    const response = await api.put(`/users/${id}`, data);
    return response.data;
  },

  async updateProfilePicture(id, file) {
    const formData = new FormData();
    formData.append('image', file);
    const response = await api.put(`/users/${id}/picture`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  },

  async followUser(id) {
    const response = await api.post(`/users/${id}/follow`);
    return response.data;
  },

  async unfollowUser(id) {
    const response = await api.delete(`/users/${id}/follow`);
    return response.data;
  },

  async getFollowers(id) {
    const response = await api.get(`/users/${id}/followers`);
    return response.data;
  },

  async getFollowing(id) {
    const response = await api.get(`/users/${id}/following`);
    return response.data;
  },

  async searchUsers(query) {
    const response = await api.get(`/users/search?q=${encodeURIComponent(query)}`);
    return response.data;
  },

  async getUserPosts(id, page = 1, limit = 12) {
    const response = await api.get(`/users/${id}/posts?page=${page}&limit=${limit}`);
    return response.data;
  },

  getProfilePictureUrl(pictureId) {
    if (!pictureId) return null;
    return `${API_URL}/images/${pictureId}`;
  }
};
