import React from 'react';

interface HeaderProps {
    children?: React.ReactNode;
}

export const Header: React.FC<HeaderProps> = ({ children }) => {
  return (
    <header className="pb-6 border-b border-border-color flex justify-between items-center">
      <div className="text-left">
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary">
            Local Media Finder <span className="text-primary">AI</span>
          </h1>
          <p className="mt-2 text-lg text-text-secondary">
            Find every local media directory for your business or niche.
          </p>
      </div>
      <div>
        {children}
      </div>
    </header>
  );
};