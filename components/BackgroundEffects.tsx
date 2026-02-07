import React, { useEffect, useRef } from 'react';

interface BackgroundEffectsProps {
  gradient: string; // Tailwind classes for gradient
  particleColor: string; // Base RGB string e.g., "251, 113, 133"
}

const BackgroundEffects: React.FC<BackgroundEffectsProps> = ({ 
  gradient = "bg-gradient-to-br from-rose-50 via-pink-50 to-rose-100", 
  particleColor = "251, 113, 133" // default rose
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particleColorRef = useRef(particleColor);

  // Keep ref in sync with prop for the animation loop
  useEffect(() => {
    particleColorRef.current = particleColor;
  }, [particleColor]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle Configuration
    const particleCount = Math.min(Math.floor((width * height) / 10000), 100);
    const connectionDistance = 150;
    const mouseDistance = 200;

    interface Point {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
    }

    const particles: Point[] = [];

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 1,
      });
    }

    let mouseX = -1000;
    let mouseY = -1000;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    let animId: number;

    const animate = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      const currentRGB = particleColorRef.current;

      particles.forEach((p, i) => {
        // Move particle
        p.x += p.vx;
        p.y += p.vy;

        // Bounce off walls
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Mouse interaction (repel)
        const dxMouse = mouseX - p.x;
        const dyMouse = mouseY - p.y;
        const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);
        
        if (distMouse < mouseDistance) {
          const force = (mouseDistance - distMouse) / mouseDistance;
          const angle = Math.atan2(dyMouse, dxMouse);
          const push = force * 1.5;
          p.x -= Math.cos(angle) * push;
          p.y -= Math.sin(angle) * push;
        }

        // Draw Particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${currentRGB}, 0.6)`;
        ctx.fill();

        // Draw Connections
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < connectionDistance) {
            ctx.beginPath();
            const opacity = 0.3 * (1 - distance / connectionDistance);
            ctx.strokeStyle = `rgba(${currentRGB}, ${opacity})`;
            ctx.lineWidth = 1;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });

      animId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  // Background floating hearts
  const hearts = Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    animationDelay: `${Math.random() * 10}s`,
    duration: `${15 + Math.random() * 10}s`,
    scale: 0.5 + Math.random() * 1,
    opacity: 0.1 + Math.random() * 0.2,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 transition-colors duration-1000">
      {/* Base Gradient Layer with Transition */}
      <div className={`absolute inset-0 transition-all duration-1000 ${gradient}`} />
      
      {/* Neural Network Canvas Layer */}
      <canvas ref={canvasRef} className="absolute inset-0 transition-opacity duration-1000" />

      {/* Floating Hearts Layer */}
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute transition-colors duration-1000 animate-float"
          style={{
            left: heart.left,
            bottom: '-10%',
            animationDelay: heart.animationDelay,
            animationDuration: heart.duration,
            fontSize: `${heart.scale * 2}rem`,
            opacity: heart.opacity,
            color: `rgba(${particleColor}, 0.4)`
          }}
        >
          ❤️
        </div>
      ))}
    </div>
  );
};

export default BackgroundEffects;