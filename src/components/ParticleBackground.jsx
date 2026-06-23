import { useEffect, useRef } from 'react';

const ParticleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    
    const mouse = {
      x: null,
      y: null,
      radius: 120,
      targetX: null,
      targetY: null
    };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const handleMouseMove = (e) => {
      // Ease mouse coordinates for smoother parallax
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.targetX = null;
      mouse.targetY = null;
    };

    // Particle Class
    class Particle {
      constructor(w, h) {
        this.w = w;
        this.h = h;
        this.reset();
      }

      reset() {
        this.x = Math.random() * this.w;
        this.y = Math.random() * this.h;
        // Simulated 3D Depth (0.2 to 1.8)
        this.z = Math.random() * 1.6 + 0.2;
        
        // Speed scaling inverse to depth (farther particles move slower)
        const baseSpeed = 0.5;
        this.vx = (Math.random() - 0.5) * baseSpeed * (1 / this.z);
        this.vy = (Math.random() - 0.5) * baseSpeed * (1 / this.z);
        
        this.baseRadius = Math.random() * 2 + 1;
        this.radius = this.baseRadius * this.z;
        
        // Select color theme
        const colors = [
          'rgba(124, 58, 237, ', // purple
          'rgba(6, 182, 212, ',  // cyan
          'rgba(236, 72, 153, '   // pink
        ];
        this.colorPrefix = colors[Math.floor(Math.random() * colors.length)];
        this.alpha = (Math.random() * 0.4 + 0.1) * (this.z / 1.8);
      }

      update(mouseX, mouseY) {
        // Move particle
        this.x += this.vx;
        this.y += this.vy;

        // Mouse Parallax effect (3D depth layer displacement)
        if (mouseX !== null && mouseY !== null) {
          const dx = (mouseX - this.w / 2) * 0.015 * this.z;
          const dy = (mouseY - this.h / 2) * 0.015 * this.z;
          // Apply depth displacement towards cursor (creates depth parallax)
          this.x += (this.vx - dx * 0.05) * 0.1;
          this.y += (this.vy - dy * 0.05) * 0.1;
          
          // Repel from mouse circle
          const distDx = this.x - mouseX;
          const distDy = this.y - mouseY;
          const dist = Math.sqrt(distDx * distDx + distDy * distDy);
          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            // Push away
            this.x += (distDx / dist) * force * 3 * (1 / this.z);
            this.y += (distDy / dist) * force * 3 * (1 / this.z);
          }
        }

        // Boundaries checks (wrap around)
        if (this.x < 0) this.x = this.w;
        if (this.x > this.w) this.x = 0;
        if (this.y < 0) this.y = this.h;
        if (this.y > this.h) this.y = 0;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${this.colorPrefix}${this.alpha})`;
        ctx.fill();
      }
    }

    const initParticles = () => {
      particles = [];
      // Scale particle density with screen resolution
      const count = Math.min(Math.floor((canvas.width * canvas.height) / 9000), 120);
      for (let i = 0; i < count; i++) {
        particles.push(new Particle(canvas.width, canvas.height));
      }
    };

    const drawConnections = () => {
      const maxDistance = 110;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const p1 = particles[i];
          const p2 = particles[j];

          // Connect only if they are in similar depth layers to keep the 3D feel
          if (Math.abs(p1.z - p2.z) > 0.4) continue;

          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * 0.12 * Math.min(p1.alpha, p2.alpha);
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            // Gradient connection line
            const grad = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
            grad.addColorStop(0, `${p1.colorPrefix}${alpha})`);
            grad.addColorStop(1, `${p2.colorPrefix}${alpha})`);
            ctx.strokeStyle = grad;
            ctx.lineWidth = 0.8 * ((p1.z + p2.z) / 2);
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      // Smooth out mouse movement
      if (mouse.targetX !== null && mouse.x !== null) {
        mouse.x += (mouse.targetX - mouse.x) * 0.08;
        mouse.y += (mouse.targetY - mouse.y) * 0.08;
      } else if (mouse.targetX !== null) {
        mouse.x = mouse.targetX;
        mouse.y = mouse.targetY;
      } else {
        mouse.x = null;
        mouse.y = null;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw subtle background radial glow at mouse pos
      if (mouse.x !== null && mouse.y !== null) {
        const mouseGlow = ctx.createRadialGradient(
          mouse.x, mouse.y, 0,
          mouse.x, mouse.y, mouse.radius * 2
        );
        mouseGlow.addColorStop(0, 'rgba(124, 58, 237, 0.04)');
        mouseGlow.addColorStop(0.5, 'rgba(6, 182, 212, 0.02)');
        mouseGlow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = mouseGlow;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, mouse.radius * 2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Update and draw particles
      particles.forEach(p => {
        p.update(mouse.x, mouse.y);
        p.draw();
      });

      // Draw connections
      drawConnections();

      animationFrameId = requestAnimationFrame(animate);
    };

    // Bind event listeners
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Initial setup
    handleResize();
    animate();

    // Clean up
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-canvas" />;
};

export default ParticleBackground;
