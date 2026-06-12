import { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom' // Add this import

const AuthPage = () => {

  const back_end_url= import.meta.env.VITE_BACK_END_URL

  const navigate = useNavigate(); // Add this hook
  const [isLogin, setIsLogin] = useState(true);
  
  // Separate form data for login and register
  const [loginData, setLoginData] = useState({
    username: '',
    password: '',
    rememberMe: false
  });
  
  const [registerData, setRegisterData] = useState({
    username: '',
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    transactionPin: '' // Added transaction pin field
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  
  // Popup message state
  const [popup, setPopup] = useState({
    show: false,
    message: '',
    type: 'success', // 'success', 'error', 'info'
    title: ''
  });

  // Show popup function
  const showPopup = (message, type = 'success', title = '') => {
    const titles = {
      success: 'Success!',
      error: 'Error!',
      info: 'Notice'
    };
    
    setPopup({
      show: true,
      message: message,
      type: type,
      title: title || titles[type]
    });
    
    // Auto hide after 3 seconds
    setTimeout(() => {
      setPopup({ ...popup, show: false });
    }, 3000);
  };

  // Close popup manually
  const closePopup = () => {
    setPopup({ ...popup, show: false });
  };

  // Function to verify email with token
  const verifyEmailToken = async (token) => {
    setIsVerifying(true);
    try {
      const response = await axios.post(
        back_end_url+'/auth/verify_email',
        { token: token },
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );
      
      console.log('Email verification success:', response.data);
      showPopup(
        'Email verified successfully! You can now login to your account.',
        'success',
        'Email Verified'
      );
      
      // Switch to login form after successful verification
      setIsLogin(true);
      
      // Clear URL parameters without reloading the page
      window.history.replaceState({}, document.title, window.location.pathname);
      
      return response.data;
    } catch (error) {
      console.error('Email verification failed:', error);
      
      // Show specific error messages based on response
      if (error.response?.status === 400) {
        showPopup(
          'Invalid or expired verification token. Please request a new verification email.',
          'error',
          'Verification Failed'
        );
      } else if (error.response?.status === 404) {
        showPopup(
          'Verification service not found. Please try again later.',
          'error',
          'Service Error'
        );
      } else if (error.response?.data?.message) {
        showPopup(error.response.data.message, 'error', 'Verification Failed');
      } else {
        showPopup(
          'Failed to verify email. Please check your link or try again.',
          'error',
          'Verification Failed'
        );
      }
      throw error;
    } finally {
      setIsVerifying(false);
    }
  };

  // Check for token in URL on component mount
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');
    
    if (token) {
      // Automatically verify the email when token is present
      verifyEmailToken(token);
      console.log(token)
    }
  }, []); // Empty dependency array means this runs once on mount

  // Handle login form input changes
  const handleLoginChange = (e) => {
    const { name, value, type, checked } = e.target;
    setLoginData({
      ...loginData,
      [name]: type === 'checkbox' ? checked : value
    });
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  // Handle register form input changes
  const handleRegisterChange = (e) => {
    const { name, value, type, checked } = e.target;
    setRegisterData({
      ...registerData,
      [name]: type === 'checkbox' ? checked : value
    });
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  // Validate login form
  const validateLogin = () => {
    const newErrors = {};
    
    if (!loginData.username.trim()) {
      newErrors.username = 'Username is required';
    }
    
    if (!loginData.password) {
      newErrors.password = 'Password is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Validate register form
  const validateRegister = () => {
    const newErrors = {};
    
    if (!registerData.username.trim()) {
      newErrors.username = 'Username is required';
    } else if (registerData.username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters';
    } else if (!/^[a-zA-Z0-9_]+$/.test(registerData.username)) {
      newErrors.username = 'Username can only contain letters, numbers, and underscores';
    }
    
    if (!registerData.name.trim()) {
      newErrors.name = 'Full name is required';
    }
    
    if (!registerData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(registerData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!registerData.password) {
      newErrors.password = 'Password is required';
    } else if (registerData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (!registerData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (registerData.password !== registerData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    // Validate transaction pin
    if (!registerData.transactionPin) {
      newErrors.transactionPin = 'Transaction pin is required';
    } else if (!/^\d{4}$/.test(registerData.transactionPin)) {
      newErrors.transactionPin = 'Transaction pin must be exactly 4 digits';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Login API call
  const handleLogin = async () => {
    try {
      const response = await axios.post(
        back_end_url+'/auth/login',
        loginData,
        {
          withCredentials: true,
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );
      
      
      // Store token if needed (assuming your API returns a token)
      if (response.data.access_token) {
        localStorage.setItem('authToken', response.data.access_token);
      }
      
      // Store user role and other info
      if (response.data.user) {
        localStorage.setItem('userRole', response.data.user.role);
        localStorage.setItem('username', response.data.user.username);
      }
      
      showPopup(`Welcome back, ${loginData.username}!`, 'success', 'Login Successful');
      
      // Navigate based on role
      // Assuming your API returns user role in response.data.user.role
      // or response.data.role based on your API structure
      const userRole =  response.data.role;
      // navigate('/admin/dash');
      
      if (userRole == 'admin') {
        // Navigate to admin dashboard
        setTimeout(() => {
          navigate('/admin/dash');
        }, 2000);
      } else {
        // Navigate to user home page
        setTimeout(() => {
          navigate('/dashboard');
        }, 2000);
      }
      
      return response.data;
    } catch (error) {
      console.error('Login failed:', error);
      
      // Show specific error messages based on response
      if (error.response?.status === 401) {
        showPopup('Invalid username or password. Please try again.', 'error', 'Login Failed');
      } else if (error.response?.status === 404) {
        showPopup('Server not found. Please check your connection.', 'error', 'Connection Error');
      } else if (error.response?.status === 403) {
        showPopup('Kindly check your email for verification', 'error', 'Verification Required');
      } else if (error.response?.data?.message) {
        showPopup(error.response.data.message, 'error', 'Login Failed');
      } else {
        showPopup('Login failed. Please check your credentials.', 'error', 'Login Failed');
      }
      throw error;
    }
  };

  // Register API call
  const handleRegister = async () => {
    try {
      const response = await axios.post(
        back_end_url+'/auth/register',
        registerData,
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );
      console.log('Register Success:', response.data);
      showPopup(
        `Account created successfully for ${registerData.username}! Please check your email to verify your account.`,
        'success',
        'Registration Successful'
      );
      return response.data;
    } catch (error) {
      console.error('Registration failed:', error);
      
      // Show specific error messages based on response
      if (error.response?.status === 409) {
        showPopup('Username already exists. Please choose a different username.', 'error', 'Registration Failed');
      } else if (error.response?.status === 422) {
        showPopup('Validation failed. Please check your input.', 'error', 'Registration Failed');
      } else if (error.response?.data?.message) {
        showPopup(error.response.data.message, 'error', 'Registration Failed');
      } else {
        showPopup('Registration failed. Please try again.', 'error', 'Registration Failed');
      }
      throw error;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate based on form type
    const isValid = isLogin ? validateLogin() : validateRegister();
    if (!isValid) {
      showPopup('Please fix the errors in the form.', 'error', 'Validation Error');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      if (isLogin) {
        await handleLogin();
        // Reset login form
        setLoginData({
          username: '',
          password: '',
          rememberMe: false
        });
      } else {
        await handleRegister();
        // Reset register form
        setRegisterData({
          username: '',
          name: '',
          email: '',
          password: '',
          confirmPassword: '',
          transactionPin: ''
        });
        // Optionally switch to login mode after registration
        setIsLogin(true);
      }
    } catch (error) {
      // Error already handled in individual functions
      console.error('Submit error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleForm = () => {
    setIsLogin(!isLogin);
    setErrors({});
    // Clear only the relevant form data
    if (isLogin) {
      // Switching from login to register - clear login data
      setLoginData({
        username: '',
        password: '',
        rememberMe: false
      });
    } else {
      // Switching from register to login - clear register data
      setRegisterData({
        username: '',
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        transactionPin: ''
      });
    }
  };

  // Popup component styles based on type
  const getPopupStyles = () => {
    switch (popup.type) {
      case 'success':
        return 'bg-green-500 border-green-600';
      case 'error':
        return 'bg-red-500 border-red-600';
      case 'info':
        return 'bg-blue-500 border-blue-600';
      default:
        return 'bg-green-500 border-green-600';
    }
  };

  const getIconStyles = () => {
    switch (popup.type) {
      case 'success':
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
          </svg>
        );
      case 'error':
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        );
      case 'info':
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        );
      default:
        return null;
    }
  };

  // Loading overlay for verification process
  if (isVerifying) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <div className="flex justify-center mb-4">
            <svg className="animate-spin h-12 w-12 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Verifying Email</h2>
          <p className="text-gray-600">Please wait while we verify your email address...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 flex items-center justify-center p-4">
      {/* Custom Popup Notification */}
      {popup.show && (
        <div className="fixed top-5 right-5 z-50 animate-slideIn">
          <div className={`${getPopupStyles()} text-white rounded-lg shadow-lg border-l-4 min-w-[300px] max-w-md`}>
            <div className="p-4">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  {getIconStyles()}
                </div>
                <div className="ml-3 flex-1">
                  <h3 className="font-semibold text-lg">{popup.title}</h3>
                  <p className="text-sm opacity-90 mt-1">{popup.message}</p>
                </div>
                <button
                  onClick={closePopup}
                  className="ml-4 flex-shrink-0 text-white hover:text-gray-200 transition"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </button>
              </div>
            </div>
            {/* Progress bar for auto-hide */}
            <div className="h-1 bg-white bg-opacity-30 w-full">
              <div className="h-full bg-white animate-shrink"></div>
            </div>
          </div>
        </div>
      )}

      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="text-gray-600">
            {isLogin 
              ? 'Sign in to access your account' 
              : 'Join our community today'
            }
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="p-8">
            {/* Form Toggle */}
            <div className="flex mb-8 rounded-lg bg-gray-100 p-1">
              <button
                type="button"
                className={`flex-1 py-3 text-center font-medium rounded-md transition-all ${isLogin ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'}`}
                onClick={() => setIsLogin(true)}
              >
                Sign In
              </button>
              <button
                type="button"
                className={`flex-1 py-3 text-center font-medium rounded-md transition-all ${!isLogin ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'}`}
                onClick={() => setIsLogin(false)}
              >
                Sign Up
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Username field (for both login and register) */}
              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="username">
                  Username
                </label>
                <input
                  id="username"
                  name="username"
                  type="text"
                  value={isLogin ? loginData.username : registerData.username}
                  onChange={isLogin ? handleLoginChange : handleRegisterChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition ${errors.username ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder={isLogin ? "johndoe123" : "Choose a username"}
                />
                {errors.username && <p className="mt-1 text-red-500 text-sm">{errors.username}</p>}
              </div>

              {/* Name field (only for registration) */}
              {!isLogin && (
                <div className="mb-6 animate-fadeIn">
                  <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="name">
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={registerData.name}
                    onChange={handleRegisterChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
                    placeholder="John Doe"
                  />
                  {errors.name && <p className="mt-1 text-red-500 text-sm">{errors.name}</p>}
                </div>
              )}

              {/* Email field (only for registration) */}
              {!isLogin && (
                <div className="mb-6 animate-fadeIn">
                  <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="email">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={registerData.email}
                    onChange={handleRegisterChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                    placeholder="you@example.com"
                  />
                  {errors.email && <p className="mt-1 text-red-500 text-sm">{errors.email}</p>}
                </div>
              )}

              {/* Password field */}
              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="password">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  value={isLogin ? loginData.password : registerData.password}
                  onChange={isLogin ? handleLoginChange : handleRegisterChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition ${errors.password ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="••••••••"
                />
                {errors.password && <p className="mt-1 text-red-500 text-sm">{errors.password}</p>}
              </div>

              {/* Confirm Password field (only for registration) */}
              {!isLogin && (
                <div className="mb-6 animate-fadeIn">
                  <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="confirmPassword">
                    Confirm Password
                  </label>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    value={registerData.confirmPassword}
                    onChange={handleRegisterChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition ${errors.confirmPassword ? 'border-red-500' : 'border-gray-300'}`}
                    placeholder="••••••••"
                  />
                  {errors.confirmPassword && <p className="mt-1 text-red-500 text-sm">{errors.confirmPassword}</p>}
                </div>
              )}

              {/* Transaction Pin field (only for registration) */}
              {!isLogin && (
                <div className="mb-6 animate-fadeIn">
                  <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="transactionPin">
                    Transaction PIN (4 digits)
                  </label>
                  <input
                    id="transactionPin"
                    name="transactionPin"
                    type="password"
                    maxLength="4"
                    pattern="\d*"
                    value={registerData.transactionPin}
                    onChange={handleRegisterChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition ${errors.transactionPin ? 'border-red-500' : 'border-gray-300'}`}
                    placeholder="Enter 4-digit PIN"
                    inputMode="numeric"
                  />
                  {errors.transactionPin && <p className="mt-1 text-red-500 text-sm">{errors.transactionPin}</p>}
                  <p className="mt-1 text-gray-500 text-xs">This PIN will be used for secure transactions</p>
                </div>
              )}

              {/* Remember me & Forgot password (only for login) */}
              {isLogin ? (
                <div className="flex justify-between items-center mb-8">
                  <div className="flex items-center">
                    <input
                      id="rememberMe"
                      name="rememberMe"
                      type="checkbox"
                      checked={loginData.rememberMe}
                      onChange={handleLoginChange}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label htmlFor="rememberMe" className="ml-2 block text-sm text-gray-700">
                      Remember me
                    </label>
                  </div>
                  <a href="/Forgot" className="text-sm text-blue-600 hover:text-blue-800 transition">
                    Forgot password?
                  </a>
                </div>
              ) : (
                <div className="mb-8 text-sm text-gray-600">
                  By signing up, you agree to our 
                  <a href="#" className="text-blue-600 hover:text-blue-800 ml-1">Terms of Service</a> and 
                  <a href="#" className="text-blue-600 hover:text-blue-800 ml-1">Privacy Policy</a>.
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-3 px-4 rounded-lg font-medium text-white transition-all ${isSubmitting ? 'bg-blue-400' : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-md hover:shadow-lg'}`}
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    {isLogin ? 'Signing in...' : 'Creating account...'}
                  </span>
                ) : (
                  isLogin ? 'Sign In' : 'Sign Up'
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="mt-8 flex items-center">
              <div className="flex-grow border-t border-gray-300"></div>
              <span className="flex-shrink mx-4 text-gray-500 text-sm">Or continue with</span>
              <div className="flex-grow border-t border-gray-300"></div>
            </div>

            {/* Social Login */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              <button className="flex justify-center items-center py-3 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
              </button>
              <button className="flex justify-center items-center py-3 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                <svg className="w-5 h-5" fill="#000000" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z"/>
                </svg>
              </button>
              <button className="flex justify-center items-center py-3 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                <svg className="w-5 h-5" fill="#1DA1F2" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.213c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </button>
            </div>

            {/* Toggle Form Link */}
            <div className="mt-8 text-center">
              <p className="text-gray-700">
                {isLogin ? "Don't have an account?" : "Already have an account?"}
                <button
                  type="button"
                  onClick={toggleForm}
                  className="ml-1 text-blue-600 font-medium hover:text-blue-800 transition"
                >
                  {isLogin ? 'Sign up' : 'Sign in'}
                </button>
              </p>
            </div>
          </div>
          
          {/* Decorative Bottom */}
          <div className="h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
        </div>
        
        {/* Footer */}
        <div className="mt-8 text-center text-gray-600 text-sm">
          <p>© 2024 AuthFlow. All rights reserved.</p>
        </div>
      </div>

      {/* Add CSS for animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        @keyframes shrink {
          from {
            width: 100%;
          }
          to {
            width: 0%;
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        
        .animate-slideIn {
          animation: slideIn 0.3s ease-out;
        }
        
        .animate-shrink {
          animation: shrink 3s linear forwards;
        }
      `}</style>
    </div>
  );
};

export default AuthPage;