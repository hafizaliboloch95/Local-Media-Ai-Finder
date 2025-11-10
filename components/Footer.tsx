import React from 'react';
import { SystemStatus } from './SystemStatus';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-white border-t border-border-color mt-12 py-4">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl flex justify-between items-center text-sm text-text-secondary">
        <p>&copy; 2024 FineTech Services. All rights reserved.</p>
        <SystemStatus />
      </div>
    </footer>
  );
};