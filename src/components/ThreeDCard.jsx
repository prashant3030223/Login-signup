import { useState, useRef } from 'react';

const ThreeDCard = ({ children, isFlipped }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Calculate mouse position relative to card center (range -0.5 to 0.5)
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;

    // Max rotation angles (degrees)
    const maxTiltX = 12; 
    const maxTiltY = 12;

    // Calculate rotation angles
    // Vertical mouse offset tilts around X-axis
    const tiltX = -(mouseY / (height / 2)) * maxTiltX;
    // Horizontal mouse offset tilts around Y-axis
    const tiltY = (mouseX / (width / 2)) * maxTiltY;

    setTilt({ x: tiltX, y: tiltY });

    // Calculate local mouse position within the card container
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    containerRef.current.style.setProperty('--mouse-x', `${x}px`);
    containerRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  // Adjust tilt directions based on flip state to ensure natural perspective tilting
  const tiltStyle = {
    transform: isFlipped
      ? `rotateY(180deg) rotateX(${isHovered ? -tilt.x : 0}deg) rotateY(${isHovered ? -tilt.y : 0}deg)`
      : `rotateX(${isHovered ? tilt.x : 0}deg) rotateY(${isHovered ? tilt.y : 0}deg)`,
    transition: isHovered 
      ? 'transform 0.08s cubic-bezier(0.25, 1, 0.5, 1)' 
      : 'transform 0.6s cubic-bezier(0.25, 0.8, 0.25, 1)'
  };

  return (
    <div 
      ref={containerRef}
      className="scene-container"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div 
        className={`card-3d-wrapper ${isFlipped ? 'flipped' : ''}`}
        style={tiltStyle}
      >
        {children}
      </div>
    </div>
  );
};

export default ThreeDCard;
