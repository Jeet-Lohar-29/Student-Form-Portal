import React from 'react';
import { useLocation, Link } from 'react-router-dom';

const Success = () => {
  const location = useLocation();
  const state = location.state || {};
  const formName = state.formName || 'Form';
  const message = state.message || 'Your submission has been successfully processed.';

  return (
    <div className="success-container">
      <div className="success-card">
        <div className="success-icon-wrapper">
          <svg
            className="success-icon"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <h2 className="success-title">Submission Successful!</h2>
        <p className="success-form-name">{formName}</p>
        <p className="success-message">{message}</p>
        
        <div className="success-actions">
          <Link to="/" className="btn btn-primary">
            Return to Home
          </Link>
          <button 
            onClick={() => window.history.back()} 
            className="btn btn-secondary"
          >
            Submit Another Response
          </button>
        </div>
      </div>
    </div>
  );
};

export default Success;
