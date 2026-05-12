import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const navigate = useNavigate();
  const { register, error, clearError } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    username: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setFormError('');
    clearError();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setFormError('');

    // Basic validation
    if (formData.username.length < 3) {
      setFormError('Username must be at least 3 characters');
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setFormError('Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    try {
      await register(formData);
      navigate('/');
    } catch (err) {
      setFormError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const isFormValid = 
    formData.email && 
    formData.name && 
    formData.username && 
    formData.password;

  return (
    <div className="min-h-screen bg-ig-background flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Register Box */}
        <div className="bg-white border border-ig-border p-10 mb-2">
          <h1 className="text-4xl font-semibold text-center mb-4 font-instagram">
            Instagram
          </h1>

          <p className="text-ig-secondary text-center text-lg font-semibold mb-6">
            Sign up to see photos from your friends.
          </p>

          <form onSubmit={handleSubmit} className="space-y-2">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="input-field"
            />
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="input-field"
            />
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
              required
              className="input-field"
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              className="input-field"
            />

            {(formError || error) && (
              <p className="text-ig-error text-sm text-center">
                {formError || error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || !isFormValid}
              className="btn-primary w-full mt-4"
            >
              {loading ? 'Signing up...' : 'Sign up'}
            </button>
          </form>

          <p className="text-xs text-ig-secondary text-center mt-6">
            By signing up, you agree to our Terms, Privacy Policy and Cookies Policy.
          </p>
        </div>

        {/* Login link */}
        <div className="bg-white border border-ig-border p-5 text-center">
          <p className="text-sm">
            Have an account?{' '}
            <Link to="/login" className="link-primary">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
