import React, { useEffect, useState } from 'react';
import './TransitionLoader.css';

export default function TransitionLoader({ isActive, onComplete }) {
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (!isActive) return;

    // Start closing animation faster
    const closeTimer = setTimeout(() => {
      setIsClosing(true);
    }, 400);

    // Complete transition faster
    const completeTimer = setTimeout(() => {
      onComplete();
      setIsClosing(false);
    }, 1200);

    return () => {
      clearTimeout(closeTimer);
      clearTimeout(completeTimer);
    };
  }, [isActive, onComplete]);

  if (!isActive) return null;

  return (
    <div className={`transition-loader ${isClosing ? 'is-closing' : ''}`}>
      <div className="transition-circle-mask"></div>
    </div>
  );
}
