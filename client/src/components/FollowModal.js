import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiUser } from 'react-icons/fi';
import { userService } from '../services/userService';
import Spinner from './Spinner';

const UserList = ({ users, onClose }) => {
  return (
    <div className="py-2">
      {users.map((user) => (
        <Link
          key={user._id}
          to={`/${user.username}`}
          onClick={onClose}
          className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 transition-colors"
        >
          <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden">
            {user.profilePicture ? (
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
            <p className="font-semibold text-sm">{user.username}</p>
            <p className="text-gray-500 text-sm">{user.name}</p>
          </div>
        </Link>
      ))}
      {users.length === 0 && (
        <p className="text-center text-gray-500 py-8">No users</p>
      )}
    </div>
  );
};

const FollowModal = ({ userId, type, onClose }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = type === 'followers'
          ? await userService.getFollowers(userId)
          : await userService.getFollowing(userId);
        setUsers(data.followers || data.following || []);
      } catch (err) {
        console.error('Fetch users error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, [userId, type]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-sm overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-ig-border">
          <div></div>
          <h2 className="font-semibold capitalize">{type}</h2>
          <button onClick={onClose} className="text-xl">&times;</button>
        </div>
        <div className="max-h-96 overflow-y-auto">
          {loading ? <Spinner /> : <UserList users={users} onClose={onClose} />}
        </div>
      </div>
    </div>
  );
};

export default FollowModal;
