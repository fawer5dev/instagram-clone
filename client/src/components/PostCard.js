import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiMessageCircle, FiTrash2, FiUser } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import { postService } from '../services/postService';
import { userService } from '../services/userService';
import { useAuth } from '../context/AuthContext';
import { formatDistanceToNow } from '../utils/dateUtils';

const PostCard = ({ post, onLike, onUnlike, onDelete }) => {
  const { user } = useAuth();
  const [showFullCaption, setShowFullCaption] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const isOwner = user?._id === post.user._id;
  const captionTruncateLength = 100;
  const shouldTruncate = post.caption && post.caption.length > captionTruncateLength;

  const handleLikeClick = () => {
    if (post.isLiked) {
      onUnlike(post._id);
    } else {
      onLike(post._id);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      setIsDeleting(true);
      await onDelete(post._id);
      setIsDeleting(false);
    }
  };

  return (
    <article className="bg-white border border-ig-border rounded-lg mb-4">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3">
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
            disabled={isDeleting}
            className="text-gray-400 hover:text-ig-error transition-colors"
          >
            <FiTrash2 size={18} />
          </button>
        )}
      </header>

      {/* Image */}
      <div className="aspect-square bg-black">
        <img
          src={postService.getImageUrl(post.image)}
          alt={post.caption || 'Post'}
          className="w-full h-full object-contain"
          loading="lazy"
        />
      </div>

      {/* Actions */}
      <div className="px-4 py-3">
        <div className="flex items-center gap-4 mb-2">
          <button
            onClick={handleLikeClick}
            className={`text-2xl transition-colors ${
              post.isLiked ? 'text-red-500' : 'hover:text-gray-500'
            }`}
          >
            {post.isLiked ? <FaHeart /> : <FiHeart />}
          </button>
          <button className="text-2xl hover:text-gray-500">
            <FiMessageCircle />
          </button>
        </div>

        {/* Likes count */}
        <p className="font-semibold text-sm mb-1">
          {post.likesCount || post.likes?.length || 0} likes
        </p>

        {/* Caption */}
        {post.caption && (
          <div className="text-sm">
            <Link to={`/${post.user.username}`} className="font-semibold mr-1">
              {post.user.username}
            </Link>
            {shouldTruncate && !showFullCaption ? (
              <>
                {post.caption.slice(0, captionTruncateLength)}...
                <button
                  onClick={() => setShowFullCaption(true)}
                  className="text-gray-400 ml-1"
                >
                  more
                </button>
              </>
            ) : (
              post.caption
            )}
          </div>
        )}

        {/* Timestamp */}
        <p className="text-xs text-gray-400 mt-2 uppercase">
          {formatDistanceToNow(post.createdAt)}
        </p>
      </div>
    </article>
  );
};

export default PostCard;
