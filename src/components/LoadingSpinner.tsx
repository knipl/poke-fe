import React from 'react';


const LoadingSpinner: React.FC<{ text?: string }> = ({ text = 'Loading...' }) => (
  <div className="flex flex-col items-center justify-center py-8">
    <img
      src="/pokeball.svg"
      alt="Loading..."
      className="animate-spin h-12 w-12 mb-2"
      style={{ animationDuration: '1s' }}
    />
    {text}
  </div>
);

export default LoadingSpinner;
