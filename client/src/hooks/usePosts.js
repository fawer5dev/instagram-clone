import { useState, useCallback } from 'react';
import { postService } from '../services/postService';

export const usePosts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);

  const fetchFeed = useCallback(async (pageNum = 1, reset = false) => {
    setLoading(true);
    setError(null);
    try {
      const data = await postService.getFeed(pageNum);
      if (reset) {
        setPosts(data.posts);
      } else {
        setPosts(prev => [...prev, ...data.posts]);
      }
      setPage(data.page);
      setHasMore(data.page < data.pages);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load posts');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchExplore = useCallback(async (pageNum = 1, reset = false) => {
    setLoading(true);
    setError(null);
    try {
      const data = await postService.getExplore(pageNum);
      if (reset) {
        setPosts(data.posts);
      } else {
        setPosts(prev => [...prev, ...data.posts]);
      }
      setPage(data.page);
      setHasMore(data.page < data.pages);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load posts');
    } finally {
      setLoading(false);
    }
  }, []);

  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      return page + 1;
    }
    return null;
  }, [loading, hasMore, page]);

  const likePost = useCallback(async (postId) => {
    try {
      const data = await postService.likePost(postId);
      setPosts(prev => prev.map(post => 
        post._id === postId 
          ? { ...post, isLiked: true, likesCount: data.likesCount }
          : post
      ));
    } catch (err) {
      console.error('Like error:', err);
    }
  }, []);

  const unlikePost = useCallback(async (postId) => {
    try {
      const data = await postService.unlikePost(postId);
      setPosts(prev => prev.map(post => 
        post._id === postId 
          ? { ...post, isLiked: false, likesCount: data.likesCount }
          : post
      ));
    } catch (err) {
      console.error('Unlike error:', err);
    }
  }, []);

  const deletePost = useCallback(async (postId) => {
    try {
      await postService.deletePost(postId);
      setPosts(prev => prev.filter(post => post._id !== postId));
      return true;
    } catch (err) {
      console.error('Delete error:', err);
      return false;
    }
  }, []);

  const addPost = useCallback((newPost) => {
    setPosts(prev => [newPost, ...prev]);
  }, []);

  const reset = useCallback(() => {
    setPosts([]);
    setPage(1);
    setHasMore(true);
    setError(null);
  }, []);

  return {
    posts,
    loading,
    error,
    hasMore,
    page,
    fetchFeed,
    fetchExplore,
    loadMore,
    likePost,
    unlikePost,
    deletePost,
    addPost,
    reset
  };
};
