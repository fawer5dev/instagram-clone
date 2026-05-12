import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiHome, FiPlusSquare, FiSearch, FiLogOut, FiUser, FiCompass } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { userService } from '../services/userService';
import CreatePostModal from './CreatePostModal';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const searchTimeoutRef = useRef(null);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    // Debounce search
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    if (query.trim().length > 0) {
      searchTimeoutRef.current = setTimeout(async () => {
        try {
          const data = await userService.searchUsers(query);
          setSearchResults(data.users);
          setShowResults(true);
        } catch (err) {
          console.error('Search error:', err);
        }
      }, 300);
    } else {
      setSearchResults([]);
      setShowResults(false);
    }
  };

  const handleUserClick = (username) => {
    setSearchQuery('');
    setSearchResults([]);
    setShowResults(false);
    navigate(`/${username}`);
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 bg-white border-b border-ig-border z-50">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="text-2xl font-semibold">
            Instagram
          </Link>

          {/* Search */}
          <div className="relative hidden md:block">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={handleSearch}
                onFocus={() => searchResults.length > 0 && setShowResults(true)}
                onBlur={() => setTimeout(() => setShowResults(false), 200)}
                className="bg-gray-100 rounded-lg py-2 pl-10 pr-4 w-64 focus:outline-none focus:ring-1 focus:ring-gray-300"
              />
            </div>

            {/* Search Results Dropdown */}
            {showResults && searchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-ig-border max-h-96 overflow-y-auto">
                {searchResults.map((result) => (
                  <button
                    key={result._id}
                    onClick={() => handleUserClick(result.username)}
                    className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden">
                      {result.profilePicture ? (
                        <img
                          src={userService.getProfilePictureUrl(result.profilePicture)}
                          alt={result.username}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400">
                          <FiUser size={20} />
                        </div>
                      )}
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-sm">{result.username}</p>
                      <p className="text-gray-500 text-sm">{result.name}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Navigation Icons */}
          <div className="flex items-center gap-5">
            <Link to="/" className="text-2xl hover:text-gray-600">
              <FiHome />
            </Link>
            <Link to="/explore" className="text-2xl hover:text-gray-600">
              <FiCompass />
            </Link>
            <button 
              onClick={() => setShowCreateModal(true)} 
              className="text-2xl hover:text-gray-600"
            >
              <FiPlusSquare />
            </button>
            <Link to={`/${user?.username}`} className="text-2xl hover:text-gray-600">
              <div className="w-7 h-7 rounded-full bg-gray-200 overflow-hidden border-2 border-transparent hover:border-gray-300">
                {user?.profilePicture ? (
                  <img
                    src={userService.getProfilePictureUrl(user.profilePicture)}
                    alt={user.username}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    <FiUser size={16} />
                  </div>
                )}
              </div>
            </Link>
            <button onClick={handleLogout} className="text-2xl hover:text-gray-600">
              <FiLogOut />
            </button>
          </div>
        </div>
      </nav>

      {showCreateModal && (
        <CreatePostModal onClose={() => setShowCreateModal(false)} />
      )}
    </>
  );
};

export default Navbar;
