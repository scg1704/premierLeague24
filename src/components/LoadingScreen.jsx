import React from 'react';
import '../componentStyles/LoadingScreen.css';

function LoadingScreen({ isExiting }) {
  return (
    <div className={`loading-container ${isExiting ? 'fade-out' : ''}`}>
      <div className="loader-pulse">
        <div className="loader-core"></div>
      </div>
    </div>
  );
}

export default LoadingScreen;