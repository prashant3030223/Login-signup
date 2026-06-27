import { useState } from 'react';
import { Mail, ArrowRight } from 'lucide-react';

const ForgotPasswordForm = ({ onBackToLogin, onSuccess }) => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [error, setError] = useState('');

  const validate = () => {
    if (!email) {
      setError('Email is required');
      return false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address');
      return false;
    }
    setError('');
    return true;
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
          <p className="scanner-text">DECRYPTING CHANNELS...</p>
        </div>
      )}

      <div className="card-header">
        <h2>Recover Access</h2>
        <p>Enter your email to decode your recovery keys</p>
      </div>

      <form onSubmit={handleSubmit} className="form-group-container">
        {/* Email Input */}
        <div className="form-group">
          <input
            id="forgot-email"
            type="email"
            placeholder=" "
            className="form-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={error ? { borderColor: '#ef4444' } : {}}
          />
          <Mail className="input-icon" size={18} />
          <label htmlFor="forgot-email" className="form-label" style={error ? { color: '#ef4444' } : {}}>
            {error || 'Email Address'}
          </label>
        </div>

        {/* Action Button */}
        <button type="submit" className="submit-btn" style={{ marginTop: '1rem' }} disabled={isLoading}>
          {isLoading ? (
            <div className="loader-spinner"></div>
          ) : (
            <>
              Initialize Recovery <ArrowRight size={18} />
            </>
          )}
        </button>

        {/* Switch back to Login */}
        <div className="toggle-mode-container">
          Remembered password?{' '}
          <button type="button" className="toggle-link" onClick={onBackToLogin}>
            Sign In
          </button>
        </div>
      </form>
    </div>
  );
};

export default ForgotPasswordForm;
