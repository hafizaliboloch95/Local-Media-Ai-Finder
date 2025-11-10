import React from 'react';

interface AuthControlsProps {
  isLoggedIn: boolean;
  onLogin: () => void;
  onLogout: () => void;
}

export const AuthControls: React.FC<AuthControlsProps> = ({ isLoggedIn, onLogin, onLogout }) => {
  if (isLoggedIn) {
    return (
      <div className="flex items-center space-x-4">
        <span className="text-sm font-medium text-text-secondary">Welcome, User</span>
        <button
          onClick={onLogout}
          className="px-4 py-2 text-sm bg-secondary border border-border-color font-semibold rounded-md hover:bg-gray-200 transition-colors"
        >
          Logout
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={onLogin}
      className="px-4 py-2 bg-primary text-white font-semibold rounded-md hover:bg-primary-hover transition-colors"
    >
      Login
    </button>
  );
};