import React from 'react';
import '../componentStyles/LoadingScreen.css';
import logoPL from '../assets/leagues/premierOne.png';

function LoadingScreen({ isExiting }) {
  return (
    <div className={`loading-container ${isExiting ? 'fade-out' : ''}`}>
      <div className="loader-pulse">
      </div>
    </div>
  );
}

export default LoadingScreen;