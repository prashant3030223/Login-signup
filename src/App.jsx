import { useState } from 'react';
import ParticleBackground from './components/ParticleBackground';
import ThreeDCard from './components/ThreeDCard';
import LoginForm from './components/LoginForm';
import SignupForm from './components/SignupForm';
import ForgotPasswordForm from './components/ForgotPasswordForm';
import SuccessView from './components/SuccessView';
import './App.css';

function App() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [successData, setSuccessData] = useState(null); // { email: '', mode: 'login' | 'signup' | 'forgot' }

  const handleToggleMode = () => {
    setIsFlipped(!isFlipped);
  };

  const handleSuccess = (email, mode) => {
    setSuccessData({ email, mode });
  };

  const handleReset = () => {
    setSuccessData(null);
    setIsForgotPassword(false);
    // If they succeeded on sign up, flip them back to login screen on reset
    if (successData?.mode === 'signup') {
      setIsFlipped(false);
    }
  };

  return (
    <main className="app-container">
      {/* 3D Parallax Canvas Background */}
      <ParticleBackground />

      {/* Ambient background glowing elements */}
      <div className="glow-blob blob-1"></div>
      <div className="glow-blob blob-2"></div>
      <div className="glow-blob blob-3"></div>

      {/* 3D Perspective Card Container */}
      <ThreeDCard isFlipped={isFlipped}>
        {/* Front Face: Login or Forgot Password */}
        {successData && (successData.mode === 'login' || successData.mode === 'forgot') ? (
          <div className="card-face card-face-front card-face-success">
            <SuccessView 
              email={successData.email} 
              mode={successData.mode} 
              onReset={handleReset} 
            />
          </div>
        ) : isForgotPassword ? (
          <ForgotPasswordForm 
            onBackToLogin={() => setIsForgotPassword(false)}
            onSuccess={(email) => handleSuccess(email, 'forgot')}
          />
        ) : (
          <LoginForm 
            onToggleMode={handleToggleMode} 
            onForgotPassword={() => setIsForgotPassword(true)}
            onSuccess={(email) => handleSuccess(email, 'login')} 
          />
        )}

        {/* Back Face: Sign Up */}
        {successData && successData.mode === 'signup' ? (
          <div className="card-face card-face-back card-face-success">
            <SuccessView 
              email={successData.email} 
              mode="signup" 
              onReset={handleReset} 
            />
          </div>
        ) : (
          <SignupForm 
            onToggleMode={handleToggleMode} 
            onSuccess={(email) => handleSuccess(email, 'signup')} 
          />
        )}
      </ThreeDCard>
    </main>
  );
}

export default App;
