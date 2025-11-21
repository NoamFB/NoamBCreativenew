import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  layer: number;
}

export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number>();
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      const particles: Particle[] = [];
      const particleCount = window.innerWidth < 768 ? 50 : 120;

      for (let i = 0; i < particleCount; i++) {
        const layer = i < particleCount * 0.3 ? 3 : i < particleCount * 0.6 ? 2 : 1;
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * (layer === 3 ? 3 : layer === 2 ? 2 : 1.5) + 1,
          speedX: (Math.random() - 0.5) * (layer === 3 ? 0.3 : layer === 2 ? 0.15 : 0.05),
          speedY: (Math.random() - 0.5) * (layer === 3 ? 0.3 : layer === 2 ? 0.15 : 0.05),
          opacity: Math.random() * 0.5 + (layer === 3 ? 0.5 : layer === 2 ? 0.3 : 0.1),
          layer
        });
      }

      particlesRef.current = particles;
    };

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((particle) => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;

        const dx = mouseRef.current.x - particle.x;
        const dy = mouseRef.current.y - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 150) {
          const force = (150 - distance) / 150;
          particle.x -= dx * force * 0.01;
          particle.y -= dy * force * 0.01;
        }

        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);

        if (particle.layer === 3) {
          ctx.fillStyle = `rgba(218, 241, 222, ${particle.opacity})`;
        } else if (particle.layer === 2) {
          ctx.fillStyle = `rgba(142, 134, 152, ${particle.opacity})`;
        } else {
          ctx.fillStyle = `rgba(35, 83, 71, ${particle.opacity})`;
        }

        ctx.fill();

        if (particle.layer >= 2) {
          ctx.shadowBlur = 15;
          ctx.shadowColor = particle.layer === 3
            ? 'rgba(218, 241, 222, 0.4)'
            : 'rgba(142, 134, 152, 0.3)';
        }
      });

      particlesRef.current.forEach((particle, i) => {
        particlesRef.current.slice(i + 1).forEach((otherParticle) => {
          const dx = particle.x - otherParticle.x;
          const dy = particle.y - otherParticle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 120 && particle.layer === otherParticle.layer) {
            ctx.beginPath();
            ctx.strokeStyle = particle.layer === 3
              ? `rgba(218, 241, 222, ${0.15 * (1 - distance / 120)})`
              : particle.layer === 2
              ? `rgba(142, 134, 152, ${0.1 * (1 - distance / 120)})`
              : `rgba(35, 83, 71, ${0.05 * (1 - distance / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(otherParticle.x, otherParticle.y);
            ctx.stroke();
          }
        });
      });
    };

    const animate = () => {
      drawParticles();
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    resizeCanvas();
    animate();

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="particle-layer"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0
      }}
    />
  );
}
