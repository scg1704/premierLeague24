import React, { useState, useEffect } from 'react';
import MainDashboard from './components/MainDashboard';
import LoadingScreen from './components/LoadingScreen';
import './App.css';

function App() {
  const [showLoader, setShowLoader] = useState(true); // ¿Se muestra el componente?
  const [isExiting, setIsExiting] = useState(false);  // ¿Está en fase de salida?

  useEffect(() => {
    // Esperamos 2.5 segundos de carga real
    const loadTimer = setTimeout(() => {
      setIsExiting(true); // Iniciamos el fade-out
      
      // Esperamos 500ms más (lo que dura la transición CSS) para desmontar
      setTimeout(() => {
        setShowLoader(false);
      }, 500); 

    }, 2500);

    return () => clearTimeout(loadTimer);
  }, []);

  return (
    <div className="App">
      {showLoader && <LoadingScreen isExiting={isExiting} />}
      {!showLoader && <MainDashboard />}
    </div>
  );
}

export default App;

//premier league colors:
//#04f5ff
//#00ff85
//#38003c
