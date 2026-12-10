import React, { useEffect, useState } from 'react';
import './LoadingScreen.css';

export default function LoadingScreen({ onLoadComplete }) {
  const [isOpening, setIsOpening] = useState(false);

  useEffect(() => {
    // Start opening animation faster
    const openTimer = setTimeout(() => {
      setIsOpening(true);
    }, 800);

    // Complete loading and notify parent
    const completeTimer = setTimeout(() => {
      onLoadComplete();
    }, 1800);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(completeTimer);
    };
  }, [onLoadComplete]);

  return (
    <div className={`loading-screen ${isOpening ? 'is-opening' : ''}`}>
      <div className="loading-circle-mask"></div>
    </div>
  );
}
