import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiUser } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { userService } from '../services/userService';

const EditProfile = () => {
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    username: user?.username || '',
    bio: user?.bio || ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const data = await userService.updateUser(user._id, formData);
      updateUser(data.user);
      setSuccess('Profile updated successfully');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-20 pb-8 max-w-2xl mx-auto px-4">
      <div className="bg-white border border-ig-border rounded-lg">
        <div className="p-6 border-b border-ig-border">
          <h1 className="text-xl font-semibold">Edit Profile</h1>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Profile Picture */}
          <div className="flex items-center gap-6">
            <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden">
              {user?.profilePicture ? (
                <img
                  src={userService.getProfilePictureUrl(user.profilePicture)}
                  alt={user.username}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  <FiUser size={20} />
                </div>
              )}
            </div>
            <div>
              <p className="font-semibold">{user?.username}</p>
              <button
                type="button"
                onClick={() => navigate(`/${user?.username}`)}
                className="text-ig-primary text-sm font-semibold"
              >
                Change profile photo
              </button>
            </div>
          </div>

          {/* Name */}
          <div className="flex flex-col md:flex-row gap-4 md:items-center">
            <label className="w-32 font-semibold text-right hidden md:block">
              Name
            </label>
            <div className="flex-1">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                maxLength={50}
                className="input-field"
                placeholder="Name"
              />
              <p className="text-xs text-gray-400 mt-1">
                Help people discover your account by using the name you're known by.
              </p>
            </div>
          </div>

          {/* Username */}
          <div className="flex flex-col md:flex-row gap-4 md:items-center">
            <label className="w-32 font-semibold text-right hidden md:block">
              Username
            </label>
            <div className="flex-1">
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                maxLength={30}
                className="input-field"
                placeholder="Username"
              />
            </div>
          </div>

          {/* Bio */}
          <div className="flex flex-col md:flex-row gap-4 md:items-start">
            <label className="w-32 font-semibold text-right hidden md:block pt-2">
              Bio
            </label>
            <div className="flex-1">
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                maxLength={150}
                rows={3}
                className="input-field resize-none"
                placeholder="Bio"
              />
              <p className="text-xs text-gray-400 mt-1">
                {formData.bio.length}/150
              </p>
            </div>
          </div>

          {/* Error/Success Messages */}
          {error && (
            <p className="text-ig-error text-sm text-center">{error}</p>
          )}
          {success && (
            <p className="text-green-600 text-sm text-center">{success}</p>
          )}

          {/* Submit */}
          <div className="flex flex-col md:flex-row gap-4 md:items-center">
            <div className="w-32 hidden md:block"></div>
            <div className="flex gap-4">
              <button
                type="submit"
                disabled={loading}
                className="btn-primary"
              >
                {loading ? 'Saving...' : 'Submit'}
              </button>
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="btn-secondary"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;
