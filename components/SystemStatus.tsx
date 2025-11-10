import React, { useState, useEffect } from 'react';

export const SystemStatus: React.FC = () => {
  const [isOperational, setIsOperational] = useState(false);

  // Simulate a health check on component mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOperational(true);
    }, 500); // Small delay to simulate async check
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex items-center space-x-2">
      {isOperational ? (
        <>
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
          <span>All Systems Operational</span>
        </>
      ) : (
         <>
          <span className="relative flex h-3 w-3">
            <span className="relative inline-flex rounded-full h-3 w-3 bg-yellow-500"></span>
          </span>
          <span>Checking status...</span>
        </>
      )}
    </div>
  );
};