
import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex items-center space-x-2">
      <div className="animate-pulse rounded-full bg-indigo-400/50 h-2 w-2"></div>
      <div className="animate-pulse rounded-full bg-indigo-400/50 h-2 w-2" style={{ animationDelay: '200ms' }}></div>
      <div className="animate-pulse rounded-full bg-indigo-400/50 h-2 w-2" style={{ animationDelay: '400ms' }}></div>
    </div>
  );
};

export default LoadingSpinner;
