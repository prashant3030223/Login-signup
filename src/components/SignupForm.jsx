import { useState } from 'react';
import { User, Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react';

const SignupForm = ({ onToggleMode, onSuccess }) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [errors, setErrors] = useState({});

  // Real-time strength analyzer
  const getPasswordStrength = (pwd) => {
    if (!pwd) return { score: 0, text: 'Strength Indicator', class: '' };
    
    let score = 0;
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;

    let text = 'Weak';
    let className = 'active-weak';
    if (score === 2) {
      text = 'Fair';
      className = 'active-fair';
    } else if (score === 3) {
      text = 'Good';
      className = 'active-good';
    } else if (score === 4) {
      text = 'Strong';
      className = 'active-strong';
    }

    return { score, text, class: className };
  };

  const strength = getPasswordStrength(password);

  const validate = () => {
    const tempErrors = {};
    if (!username) {
      tempErrors.username = 'Username is required';
    } else if (username.length < 3) {
      tempErrors.username = 'Must be at least 3 characters';
    }

    if (!email) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      tempErrors.password = 'Password is required';
    } else if (password.length < 6) {
      tempErrors.password = 'Must be at least 6 characters';
    }

    if (password !== confirmPassword) {
      tempErrors.confirmPassword = 'Passwords do not match';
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
    // Simulate API registration
    setTimeout(() => {
      setIsLoading(false);
      onSuccess(email);
    }, 1800);
  };

  return (
    <div className={`card-face card-face-back ${isShaking ? 'shake-error' : ''} ${isLoading ? 'is-loading' : ''}`}>
      {isLoading && (
        <div className="scanner-overlay">
          <div className="scanner-ring">
            <div className="scanner-ring-inner"></div>
          </div>
          <div className="scanner-line"></div>
          <p className="scanner-text">ENCRYPTING IDENTITY...</p>
        </div>
      )}
      <div className="card-header">
        <h2>Create Account</h2>
        <p>Start your journey across the grid</p>
      </div>

      <form onSubmit={handleSubmit} className="form-group-container">
        {/* Username */}
        <div className="form-group">
          <input
            id="signup-username"
            type="text"
            placeholder=" "
            className="form-input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={errors.username ? { borderColor: '#ef4444' } : {}}
          />
          <User className="input-icon" size={18} />
          <label htmlFor="signup-username" className="form-label" style={errors.username ? { color: '#ef4444' } : {}}>
            {errors.username || 'Username'}
          </label>
        </div>

        {/* Email */}
        <div className="form-group">
          <input
            id="signup-email"
            type="email"
            placeholder=" "
            className="form-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={errors.email ? { borderColor: '#ef4444' } : {}}
          />
          <Mail className="input-icon" size={18} />
          <label htmlFor="signup-email" className="form-label" style={errors.email ? { color: '#ef4444' } : {}}>
            {errors.email || 'Email Address'}
          </label>
        </div>

        {/* Password */}
        <div className="form-group">
          <input
            id="signup-password"
            type={showPassword ? 'text' : 'password'}
            placeholder=" "
            className="form-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={errors.password ? { borderColor: '#ef4444' } : {}}
          />
          <Lock className="input-icon" size={18} />
          <label htmlFor="signup-password" className="form-label" style={errors.password ? { color: '#ef4444' } : {}}>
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

        {/* Real-time Password Strength Indicator */}
        {password && (
          <div className="strength-container">
            <div className="strength-bar-wrapper">
              {[1, 2, 3, 4].map((index) => (
                <div 
                  key={index} 
                  className={`strength-segment ${index <= strength.score ? strength.class : ''}`}
                />
              ))}
            </div>
            <div 
              className="strength-text"
              style={{
                color: strength.score === 1 ? '#ef4444' : 
                       strength.score === 2 ? '#f59e0b' : 
                       strength.score === 3 ? '#eab308' : 
                       strength.score === 4 ? '#10b981' : 'var(--text-dimmed)'
              }}
            >
              Strength: {strength.text}
            </div>
          </div>
        )}

        {/* Confirm Password */}
        <div className="form-group">
          <input
            id="signup-confirm-password"
            type="password"
            placeholder=" "
            className="form-input"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            style={errors.confirmPassword ? { borderColor: '#ef4444' } : {}}
          />
          <Lock className="input-icon" size={18} />
          <label htmlFor="signup-confirm-password" className="form-label" style={errors.confirmPassword ? { color: '#ef4444' } : {}}>
            {errors.confirmPassword || 'Confirm Password'}
          </label>
        </div>

        {/* Action Button */}
        <button type="submit" className="submit-btn" style={{ marginTop: '0.25rem' }} disabled={isLoading}>
          {isLoading ? (
            <div className="loader-spinner"></div>
          ) : (
            <>
              Sign Up <ArrowRight size={18} />
            </>
          )}
        </button>

        {/* Switch to Login */}
        <div className="toggle-mode-container">
          Already have an account?{' '}
          <button type="button" className="toggle-link" onClick={onToggleMode}>
            Sign In
          </button>
        </div>
      </form>
    </div>
  );
};

export default SignupForm;
