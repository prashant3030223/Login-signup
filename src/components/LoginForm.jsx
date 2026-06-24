import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';

const LoginForm = ({ onToggleMode, onForgotPassword, onSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const tempErrors = {};
    if (!email) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Please enter a valid email address';
    }
    
    if (!password) {
      tempErrors.password = 'Password is required';
    } else if (password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
      return;
    }

    setIsLoading(true);
    // Simulate API request
    setTimeout(() => {
      setIsLoading(false);
      onSuccess(email);
    }, 1800);
  };

  return (
    <div className={`card-face card-face-front ${isShaking ? 'shake-error' : ''} ${isLoading ? 'is-loading' : ''}`}>
      {isLoading && (
        <div className="scanner-overlay">
          <div className="scanner-ring">
            <div className="scanner-ring-inner"></div>
          </div>
          <div className="scanner-line"></div>
          <p className="scanner-text">AUTHENTICATING PORTAL...</p>
        </div>
      )}
      <div className="card-header">
        <h2>Welcome Back</h2>
        <p>Login to access your cosmic dashboard</p>
      </div>

      <form onSubmit={handleSubmit} className="form-group-container">
        {/* Email Input */}
        <div className="form-group">
          <input
            id="login-email"
            type="email"
            placeholder=" "
            className="form-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={errors.email ? { borderColor: '#ef4444' } : {}}
          />
          <Mail className="input-icon" size={18} />
          <label htmlFor="login-email" className="form-label" style={errors.email ? { color: '#ef4444' } : {}}>
            {errors.email || 'Email Address'}
          </label>
        </div>

        {/* Password Input */}
        <div className="form-group">
          <input
            id="login-password"
            type={showPassword ? 'text' : 'password'}
            placeholder=" "
            className="form-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={errors.password ? { borderColor: '#ef4444' } : {}}
          />
          <Lock className="input-icon" size={18} />
          <label htmlFor="login-password" className="form-label" style={errors.password ? { color: '#ef4444' } : {}}>
            {errors.password || 'Password'}
          </label>
          
          <button
            type="button"
            className="input-icon"
            onClick={() => setShowPassword(!showPassword)}
            style={{ left: 'auto', right: '0', padding: '0 16px', height: '100%', cursor: 'pointer', background: 'none', border: 'none', display: 'flex', alignItems: 'center' }}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {/* Options Row */}
        <div className="options-row">
          <label className="checkbox-label">
            <input type="checkbox" className="custom-checkbox" />
            Remember me
          </label>
          <a 
            href="#forgot" 
            className="forgot-password-link" 
            onClick={(e) => {
              e.preventDefault();
              onForgotPassword();
            }}
          >
            Forgot Password?
          </a>
        </div>

        {/* Action Button */}
        <button type="submit" className="submit-btn" disabled={isLoading}>
          {isLoading ? (
            <div className="loader-spinner"></div>
          ) : (
            <>
              Sign In <ArrowRight size={18} />
            </>
          )}
        </button>

        {/* Divider */}
        <div className="divider">or connect with</div>

        {/* Social logins */}
        <div className="social-container">
          <button type="button" className="social-btn" aria-label="Sign in with Google">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
            </svg>
          </button>
          <button type="button" className="social-btn" aria-label="Sign in with GitHub">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
            </svg>
          </button>
        </div>

        {/* Switch to Signup */}
        <div className="toggle-mode-container">
          Don't have an account?{' '}
          <button type="button" className="toggle-link" onClick={onToggleMode}>
            Create One
          </button>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;
