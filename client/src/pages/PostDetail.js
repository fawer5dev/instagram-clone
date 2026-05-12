import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { FiArrowLeft, FiHeart, FiTrash2, FiUser } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import { postService } from '../services/postService';
import { userService } from '../services/userService';
import { useAuth } from '../context/AuthContext';
import { formatDistanceToNow } from '../utils/dateUtils';
import Spinner from '../components/Spinner';

const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const data = await postService.getPost(id);
        setPost(data.post);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load post');
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  const handleLike = async () => {
    try {
      if (post.isLiked) {
        const data = await postService.unlikePost(post._id);
        setPost(prev => ({ ...prev, isLiked: false, likesCount: data.likesCount }));
      } else {
        const data = await postService.likePost(post._id);
        setPost(prev => ({ ...prev, isLiked: true, likesCount: data.likesCount }));
      }
    } catch (err) {
      console.error('Like error:', err);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await postService.deletePost(post._id);
        navigate(`/${post.user.username}`);
      } catch (err) {
        console.error('Delete error:', err);
      }
    }
  };

  if (loading) {
    return (
      <div className="pt-20 flex justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="pt-20 text-center">
        <p className="text-ig-error text-xl">{error}</p>
        <button onClick={() => navigate(-1)} className="link-primary mt-4">
          Go Back
        </button>
      </div>
    );
  }

  const isOwner = user?._id === post.user._id;

  return (
    <div className="pt-16 pb-8 min-h-screen bg-ig-background">
      {/* Back button */}
      <div className="max-w-4xl mx-auto px-4 py-4">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
        >
          <FiArrowLeft /> Back
        </button>
      </div>

      {/* Post */}
      <article className="max-w-4xl mx-auto bg-white border border-ig-border rounded-lg overflow-hidden flex flex-col md:flex-row">
        {/* Image */}
        <div className="md:w-3/5 bg-black flex items-center justify-center">
          <img
            src={postService.getImageUrl(post.image)}
            alt={post.caption || 'Post'}
            className="w-full h-full object-contain max-h-[600px]"
          />
        </div>

        {/* Details */}
        <div className="md:w-2/5 flex flex-col">
          {/* Header */}
          <header className="flex items-center justify-between px-4 py-3 border-b border-ig-border">
            <Link to={`/${post.user.username}`} className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
                {post.user.profilePicture ? (
                  <img
                    src={userService.getProfilePictureUrl(post.user.profilePicture)}
                    alt={post.user.username}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    <FiUser size={16} />
                  </div>
                )}
              </div>
              <span className="font-semibold text-sm">{post.user.username}</span>
            </Link>
            {isOwner && (
              <button
                onClick={handleDelete}
                className="text-gray-400 hover:text-ig-error transition-colors"
              >
                <FiTrash2 size={18} />
              </button>
            )}
          </header>

          {/* Caption */}
          <div className="flex-1 p-4 overflow-y-auto">
            {post.caption && (
              <div className="flex gap-3">
                <Link to={`/${post.user.username}`}>
                  <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
                    {post.user.profilePicture ? (
                      <img
                        src={userService.getProfilePictureUrl(post.user.profilePicture)}
                        alt={post.user.username}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <FiUser size={16} />
                      </div>
                    )}
                  </div>
                </Link>
                <div>
                  <p className="text-sm">
                    <Link to={`/${post.user.username}`} className="font-semibold mr-1">
                      {post.user.username}
                    </Link>
                    {post.caption}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {formatDistanceToNow(post.createdAt)}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="border-t border-ig-border p-4">
            <div className="flex items-center gap-4 mb-2">
              <button
                onClick={handleLike}
                className={`text-2xl transition-colors ${
                  post.isLiked ? 'text-red-500' : 'hover:text-gray-500'
                }`}
              >
                {post.isLiked ? <FaHeart /> : <FiHeart />}
              </button>
            </div>
            <p className="font-semibold text-sm">
              {post.likesCount || 0} likes
            </p>
            <p className="text-xs text-gray-400 mt-1 uppercase">
              {formatDistanceToNow(post.createdAt)}
            </p>
          </div>
        </div>
      </article>
    </div>
  );
};

export default PostDetail;
