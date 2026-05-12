import { useEffect, useCallback, useRef } from 'react';
import { usePosts } from '../hooks/usePosts';
import PostCard from '../components/PostCard';
import Spinner from '../components/Spinner';

const Feed = () => {
  const { 
    posts, 
    loading, 
    error, 
    hasMore, 
    fetchFeed, 
    loadMore, 
    likePost, 
    unlikePost, 
    deletePost 
  } = usePosts();
  
  const observer = useRef();
  const loadingRef = useRef(false);

  // Initial fetch
  useEffect(() => {
    fetchFeed(1, true);
  }, [fetchFeed]);

  // Infinite scroll
  const lastPostRef = useCallback((node) => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasMore && !loadingRef.current) {
        loadingRef.current = true;
        const nextPage = loadMore();
        if (nextPage) {
          fetchFeed(nextPage).finally(() => {
            loadingRef.current = false;
          });
        }
      }
    });

    if (node) observer.current.observe(node);
  }, [loading, hasMore, loadMore, fetchFeed]);

  if (loading && posts.length === 0) {
    return (
      <div className="pt-20 flex justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error && posts.length === 0) {
    return (
      <div className="pt-20 text-center">
        <p className="text-ig-error">{error}</p>
        <button onClick={() => fetchFeed(1, true)} className="btn-primary mt-4">
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="pt-20 pb-8 max-w-lg mx-auto px-4">
      {posts.length === 0 ? (
        <div className="text-center py-12">
          <h2 className="text-xl font-semibold mb-2">Welcome to Instagram</h2>
          <p className="text-gray-500">
            Follow people to see their posts in your feed, or explore to discover new content.
          </p>
        </div>
      ) : (
        <>
          {posts.map((post, index) => {
            if (index === posts.length - 1) {
              return (
                <div key={post._id} ref={lastPostRef}>
                  <PostCard
                    post={post}
                    onLike={likePost}
                    onUnlike={unlikePost}
                    onDelete={deletePost}
                  />
                </div>
              );
            }
            return (
              <PostCard
                key={post._id}
                post={post}
                onLike={likePost}
                onUnlike={unlikePost}
                onDelete={deletePost}
              />
            );
          })}
          {loading && <Spinner />}
          {!hasMore && posts.length > 0 && (
            <p className="text-center text-gray-400 py-4">You've seen all posts</p>
          )}
        </>
      )}
    </div>
  );
};

export default Feed;
