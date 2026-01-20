import React, { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Link, useLocation, useNavigate } from 'react-router';
import Swal from 'sweetalert2';
import FormInput from '../../components/FormInput/FormInput';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { signInWithGoogle, signInUser } = useContext(AuthContext);

  // Get the user wanted to visit, default to home
  const from = location.state?.from?.pathname || '/';

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Demo login - auto-fill credentials
  const handleDemoLogin = () => {
    setFormData({
      email: 'demo@blooddonation.com',
      password: 'Demo@123'
    });
    setErrors({});
  };

  // Email/Password login
  const handleLogin = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setLoading(true);
    setErrors({});

    signInUser(formData.email, formData.password)
      .then(() => {
        Swal.fire({
          title: 'Logged In!',
          text: 'You have successfully logged in.',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false,
        });
        navigate(from, { replace: true });
      })
      .catch((err) => {
        setLoading(false);
        const errorMessage = err.code === 'auth/invalid-credential' 
          ? 'Invalid email or password' 
          : err.message;
        setErrors({ general: errorMessage });
      });
  };

  // Google login
  const handleGoogleSignIn = () => {
    setLoading(true);
    setErrors({});
    
    signInWithGoogle()
      .then((result) => {
        const newUser = {
          name: result.user.displayName,
          email: result.user.email,
          image: result.user.photoURL,
        };

        // Save user to database
        fetch('http://localhost:5000/users', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newUser),
        })
          .then((res) => res.json())
          .then((data) => {
            console.log('User saved:', data);
          });

        Swal.fire({
          title: 'Logged In!',
          text: 'You have successfully logged in with Google.',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false,
        });

        navigate(from, { replace: true });
      })
      .catch((err) => {
        setLoading(false);
        setErrors({ general: err.message });
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="w-full max-w-md">
        
        {/* Simple Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
            Welcome Back
          </h1>
          <p className="text-base" style={{ color: 'var(--text-secondary)' }}>
            Sign in to continue to your account
          </p>
        </div>

        {/* Login Card */}
        <div className="card-consistent shadow-xl">
          <div className="card-consistent-body p-8">

            <form onSubmit={handleLogin} className="space-y-5">
              <FormInput
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
                placeholder="Enter your email"
                required
                disabled={loading}
              />

              <FormInput
                label="Password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                error={errors.password}
                placeholder="Enter your password"
                required
                disabled={loading}
              />

              <div className="flex items-center justify-between">
                <a href="#" className="text-sm hover:underline" style={{ color: 'var(--accent-red)' }}>
                  Forgot password?
                </a>
              </div>

              {errors.general && (
                <div className="py-3 px-4 rounded-lg text-sm bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 border border-red-300 dark:border-red-700">
                  {errors.general}
                </div>
              )}

              <button 
                type="submit" 
                className="btn-gradient w-full flex items-center justify-center gap-2 py-3"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <LoadingSpinner />
                    <span>Signing in...</span>
                  </>
                ) : (
                  'Sign In'
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 h-px" style={{ backgroundColor: 'var(--border-color)' }}></div>
              <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>OR</span>
              <div className="flex-1 h-px" style={{ backgroundColor: 'var(--border-color)' }}></div>
            </div>

            {/* Google Sign In */}
            <button
              onClick={handleGoogleSignIn}
              className="w-full px-4 py-3 rounded-lg border-2 font-medium transition-all hover:shadow-md flex items-center justify-center gap-3"
              style={{ 
                backgroundColor: '#ffffff',
                color: '#000000',
                borderColor: '#e5e5e5'
              }}
              disabled={loading}
            >
              <svg
                aria-label="Google logo"
                width="18"
                height="18"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 512 512"
              >
                <g>
                  <path d="m0 0H512V512H0" fill="#fff"></path>
                  <path
                    fill="#34a853"
                    d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
                  ></path>
                  <path
                    fill="#4285f4"
                    d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
                  ></path>
                  <path
                    fill="#fbbc02"
                    d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
                  ></path>
                  <path
                    fill="#ea4335"
                    d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
                  ></path>
                </g>
              </svg>
              {loading ? 'Signing in...' : 'Continue with Google'}
            </button>

          </div>
        </div>

        {/* Register Link */}
        <p className="mt-6 text-center text-sm" style={{ color: 'var(--text-secondary)' }}>
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-purple-700 dark:text-purple-400 hover:text-purple-500 font-semibold"
          >
            Create account
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Login;
