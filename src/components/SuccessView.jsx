import React from 'react';

const SuccessView = ({ email, mode, onReset }) => {
  return (
    <div className="success-wrapper">
      <div className="success-icon-box">
        <svg className="checkmark-svg" viewBox="0 0 52 52">
          <circle className="checkmark-circle" cx="26" cy="26" r="25" fill="none" />
          <path className="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
        </svg>
      </div>

      <div>
        <h3 className="success-title">
          {mode === 'login' ? 'Welcome Back!' : mode === 'forgot' ? 'Keys Transmitted!' : 'Account Created!'}
        </h3>
        <p className="success-desc">
          {mode === 'login' ? (
            <>
              Successfully authenticated as <br />
              <strong style={{ color: 'var(--primary-purple)' }}>{email}</strong>
            </>
          ) : mode === 'forgot' ? (
            <>
              Sub-space recovery link transmitted to <br />
              <strong style={{ color: 'var(--primary-purple)' }}>{email}</strong>
              <br />Please execute reset sequence.
            </>
          ) : (
            <>
              Verification email sent to <br />
              <strong style={{ color: 'var(--primary-pink)' }}>{email}</strong>
              <br />Please check your inbox.
            </>
          )}
        </p>
      </div>

      <button className="success-btn" onClick={onReset}>
        Return to Portal
      </button>
    </div>
  );
};

export default SuccessView;
