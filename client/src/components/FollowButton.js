import { useState } from 'react';
import { userService } from '../services/userService';

const FollowButton = ({ userId, isFollowing: initialFollowing, onFollowChange }) => {
  const [isFollowing, setIsFollowing] = useState(initialFollowing);
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);
    try {
      if (isFollowing) {
        await userService.unfollowUser(userId);
        setIsFollowing(false);
      } else {
        await userService.followUser(userId);
        setIsFollowing(true);
      }
      if (onFollowChange) {
        onFollowChange(!isFollowing);
      }
    } catch (err) {
      console.error('Follow error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className={`px-6 py-1.5 rounded-lg font-semibold text-sm transition-colors disabled:opacity-50 ${
        isFollowing
          ? 'bg-gray-100 text-gray-900 hover:bg-gray-200'
          : 'bg-ig-primary text-white hover:bg-ig-primary-hover'
      }`}
    >
      {loading ? '...' : isFollowing ? 'Following' : 'Follow'}
    </button>
  );
};

export default FollowButton;
