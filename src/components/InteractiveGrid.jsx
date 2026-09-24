import { useRef, useEffect } from 'react';

const InteractiveGrid = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = 0;
    let height = 0;
    let particles = [];
    let leftPath = new Path2D();

    // Particle configuration
    const spacing = 20; // Used to calculate density
    const dotRadius = 3;
    const speedMultiplier = 25; // pixels per second base speed
    const repelRadius = 180;
    const maxPush = 45;

    let mouse = { x: -1000, y: -1000 };
    let smoothMouse = { x: -1000, y: -1000 };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    
    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const initParticles = () => {
      particles = [];
      const numParticles = Math.floor((width * height) / (spacing * spacing));
      for (let i = 0; i < numParticles; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          // Random velocity vector for each particle (Brownian motion)
          vx: (Math.random() - 0.5) * speedMultiplier,
          vy: (Math.random() - 0.5) * speedMultiplier,
        });
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      
      // Rebuild the cubic bezier boundary path for the current screen size
      leftPath = new Path2D();
      leftPath.moveTo(0, 0);
      leftPath.lineTo(width * 0.6, 0);
      leftPath.bezierCurveTo(
        width * 0.45, height * 0.3, 
        width * 0.55, height * 0.7, 
        width * 0.33, height
      );
      leftPath.lineTo(0, height);
      leftPath.closePath();

      initParticles();
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    
    resize();
    let lastTime = Date.now();

    const render = () => {
      const now = Date.now();
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      
      smoothMouse.x += (mouse.x - smoothMouse.x) * 0.15;
      smoothMouse.y += (mouse.y - smoothMouse.y) * 0.15;

      ctx.clearRect(0, 0, width, height);

      // We build two separate paths for the two colors to minimize draw calls
      const yellowDots = new Path2D();
      const redDots = new Path2D();

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        
        // Move particle randomly
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        
        // Seamless wrap around screen edges
        if (p.x < 0) p.x += width;
        if (p.x > width) p.x -= width;
        if (p.y < 0) p.y += height;
        if (p.y > height) p.y -= height;

        let renderX = p.x;
        let renderY = p.y;

        const dx = renderX - smoothMouse.x;
        const dy = renderY - smoothMouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // Apply magnetic repulsion force
        if (dist < repelRadius) {
          const force = (repelRadius - dist) / repelRadius;
          const push = force * force * maxPush;
          const angle = Math.atan2(dy, dx);
          renderX += Math.cos(angle) * push;
          renderY += Math.sin(angle) * push;
        }

        // Determine which side of the curvy boundary this dot is on
        const targetPath = ctx.isPointInPath(leftPath, renderX, renderY) ? yellowDots : redDots;
        targetPath.moveTo(renderX + dotRadius, renderY);
        targetPath.arc(renderX, renderY, dotRadius, 0, Math.PI * 2);
      }
      
      // Draw Yellow Dots
      ctx.fillStyle = 'rgba(234, 179, 8, 0.25)';
      ctx.fill(yellowDots);

      // Draw Red Dots
      ctx.fillStyle = 'rgba(220, 38, 38, 0.25)';
      ctx.fill(redDots);

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none mix-blend-screen"
    />
  );
};

export default InteractiveGrid;
