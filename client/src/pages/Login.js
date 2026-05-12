import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login, error, clearError } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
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

    try {
      await login(formData);
      navigate('/');
    } catch (err) {
      setFormError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-ig-background flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Login Box */}
        <div className="bg-white border border-ig-border p-10 mb-2">
          <h1 className="text-4xl font-semibold text-center mb-8 font-instagram">
            Instagram
          </h1>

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
              disabled={loading || !formData.email || !formData.password}
              className="btn-primary w-full mt-4"
            >
              {loading ? 'Logging in...' : 'Log in'}
            </button>
          </form>

          <div className="flex items-center my-6">
            <div className="flex-1 h-px bg-ig-border"></div>
            <span className="px-4 text-ig-secondary text-sm font-semibold">OR</span>
            <div className="flex-1 h-px bg-ig-border"></div>
          </div>

          <p className="text-center text-sm text-ig-secondary">
            Demo: Register a new account to get started
          </p>
        </div>

        {/* Sign up link */}
        <div className="bg-white border border-ig-border p-5 text-center">
          <p className="text-sm">
            Don't have an account?{' '}
            <Link to="/register" className="link-primary">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
