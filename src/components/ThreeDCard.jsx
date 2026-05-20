import React, { useRef, useState, useEffect } from 'react';

/**
 * ThreeDCard is a premium interactive wrapper that tilts elements in 3D 
 * space based on mouse position. Supports parallax layered elements 
 * using 'transform-style: preserve-3d' and 'translateZ()'.
 */
export default function ThreeDCard({ children, className = '', maxTilt = 12, perspective = 1000 }) {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ rx: 0, ry: 0, sx: 0, sy: 0, scale: 1 });
  const [isHovered, setIsHovered] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  // Check if touch device to disable tilt for a smoother mobile experience
  useEffect(() => {
    const checkTouch = () => {
      setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
    };
    checkTouch();
  }, []);

  const handleMouseMove = (e) => {
    if (isTouchDevice || !cardRef.current) return;
    
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Coordinates relative to card center (from -width/2 to +width/2)
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;

    // Normalize values between -1 and 1
    const xPct = mouseX / (width / 2);
    const yPct = mouseY / (height / 2);

    // Calculate rotation angles
    const rx = -(yPct * maxTilt);
    const ry = xPct * maxTilt;

    // Calculate dynamic shadow shifts in the opposite direction
    const sx = -(xPct * 14);
    const sy = -(yPct * 14);

    setCoords({ rx, ry, sx, sy, scale: 1.025 });
  };

  const handleMouseEnter = () => {
    if (isTouchDevice) return;
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    // Reset to neutral state smoothly
    setCoords({ rx: 0, ry: 0, sx: 0, sy: 0, scale: 1 });
  };

  // Styles computed dynamically
  const cardStyle = {
    transform: `perspective(${perspective}px) rotateX(${coords.rx}deg) rotateY(${coords.ry}deg) scale(${coords.scale})`,
    boxShadow: isHovered 
      ? `${coords.sx}px ${coords.sy}px 32px rgba(16, 185, 129, 0.12), 0 20px 25px -5px rgba(0, 0, 0, 0.05)`
      : '0 4px 6px -1px rgba(0, 0, 0, 0.02), 0 2px 4px -1px rgba(0, 0, 0, 0.01)',
    transition: isHovered 
      ? 'transform 0.1s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.15s cubic-bezier(0.25, 1, 0.5, 1)' 
      : 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
    transformStyle: 'preserve-3d',
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={cardStyle}
      className={`relative preserve-3d will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
