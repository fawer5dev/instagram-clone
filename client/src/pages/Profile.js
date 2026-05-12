import { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiSettings, FiGrid, FiUser } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { userService } from '../services/userService';
import PostGrid from '../components/PostGrid';
import FollowButton from '../components/FollowButton';
import FollowModal from '../components/FollowModal';
import Spinner from '../components/Spinner';

const Profile = () => {
  const { username } = useParams();
  const { user: currentUser, updateUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showFollowModal, setShowFollowModal] = useState(null);
  const fileInputRef = useRef(null);

  const isOwnProfile = currentUser?.username === username;

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      setError(null);
      try {
        const [profileData, postsData] = await Promise.all([
          userService.getUser(username),
          userService.getUserPosts(username)
        ]);
        setProfile(profileData.user);
        setPosts(postsData.posts);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load profile');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [username]);

  const handleProfilePictureChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const data = await userService.updateProfilePicture(currentUser._id, file);
      setProfile(prev => ({ ...prev, profilePicture: data.user.profilePicture }));
      updateUser(data.user);
    } catch (err) {
      console.error('Upload error:', err);
    }
  };

  const handleFollowChange = (isNowFollowing) => {
    setProfile(prev => ({
      ...prev,
      isFollowing: isNowFollowing,
      followersCount: prev.followersCount + (isNowFollowing ? 1 : -1)
    }));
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
        <Link to="/" className="link-primary mt-4 inline-block">
          Go Home
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-20 pb-8 max-w-4xl mx-auto px-4">
      {/* Profile Header */}
      <header className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-12">
        {/* Profile Picture */}
        <div className="relative">
          <div 
            className={`w-32 h-32 md:w-40 md:h-40 rounded-full bg-gray-200 overflow-hidden ${
              isOwnProfile ? 'cursor-pointer' : ''
            }`}
            onClick={() => isOwnProfile && fileInputRef.current?.click()}
          >
            {profile.profilePicture ? (
              <img
                src={userService.getProfilePictureUrl(profile.profilePicture)}
                alt={profile.username}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                <FiUser size={60} />
              </div>
            )}
          </div>
          {isOwnProfile && (
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleProfilePictureChange}
              className="hidden"
            />
          )}
        </div>

        {/* Profile Info */}
        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-4 mb-4">
            <h1 className="text-xl font-light">{profile.username}</h1>
            {isOwnProfile ? (
              <Link
                to="/accounts/edit"
                className="btn-secondary text-sm flex items-center gap-2"
              >
                Edit profile
                <FiSettings />
              </Link>
            ) : (
              <FollowButton
                userId={profile._id}
                isFollowing={profile.isFollowing}
                onFollowChange={handleFollowChange}
              />
            )}
          </div>

          {/* Stats */}
          <div className="flex justify-center md:justify-start gap-8 mb-4">
            <div className="text-center md:text-left">
              <span className="font-semibold">{profile.postCount || 0}</span>
              <span className="text-gray-500 ml-1">posts</span>
            </div>
            <button
              onClick={() => setShowFollowModal('followers')}
              className="text-center md:text-left hover:opacity-70"
            >
              <span className="font-semibold">{profile.followersCount || 0}</span>
              <span className="text-gray-500 ml-1">followers</span>
            </button>
            <button
              onClick={() => setShowFollowModal('following')}
              className="text-center md:text-left hover:opacity-70"
            >
              <span className="font-semibold">{profile.followingCount || 0}</span>
              <span className="text-gray-500 ml-1">following</span>
            </button>
          </div>

          {/* Bio */}
          <div>
            <p className="font-semibold">{profile.name}</p>
            {profile.bio && <p className="whitespace-pre-wrap">{profile.bio}</p>}
          </div>
        </div>
      </header>

      {/* Posts Grid */}
      <div className="border-t border-ig-border pt-4">
        <div className="flex justify-center gap-12 mb-4">
          <button className="flex items-center gap-1 text-sm font-semibold border-t border-black -mt-px pt-4">
            <FiGrid />
            POSTS
          </button>
        </div>

        <PostGrid posts={posts} />
      </div>

      {/* Follow Modal */}
      {showFollowModal && (
        <FollowModal
          userId={profile._id}
          type={showFollowModal}
          onClose={() => setShowFollowModal(null)}
        />
      )}
    </div>
  );
};

export default Profile;
