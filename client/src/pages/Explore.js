import { useEffect, useCallback, useRef } from 'react';
import { usePosts } from '../hooks/usePosts';
import PostGrid from '../components/PostGrid';
import Spinner from '../components/Spinner';

const Explore = () => {
  const { 
    posts, 
    loading, 
    error, 
    hasMore, 
    fetchExplore, 
    loadMore 
  } = usePosts();
  
  const observer = useRef();
  const loadingRef = useRef(false);

  // Initial fetch
  useEffect(() => {
    fetchExplore(1, true);
  }, [fetchExplore]);

  // Infinite scroll
  const lastPostRef = useCallback((node) => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasMore && !loadingRef.current) {
        loadingRef.current = true;
        const nextPage = loadMore();
        if (nextPage) {
          fetchExplore(nextPage).finally(() => {
            loadingRef.current = false;
          });
        }
      }
    });

    if (node) observer.current.observe(node);
  }, [loading, hasMore, loadMore, fetchExplore]);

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
        <button onClick={() => fetchExplore(1, true)} className="btn-primary mt-4">
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="pt-20 pb-8 max-w-5xl mx-auto px-4">
      <h1 className="text-2xl font-semibold mb-6">Explore</h1>
      
      {posts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">No posts to explore yet. Be the first to post!</p>
        </div>
      ) : (
        <>
          <PostGrid posts={posts} />
          <div ref={lastPostRef} className="py-4">
            {loading && <Spinner />}
          </div>
          {!hasMore && posts.length > 0 && (
            <p className="text-center text-gray-400 py-4">You've seen all posts</p>
          )}
        </>
      )}
    </div>
  );
};

export default Explore;
