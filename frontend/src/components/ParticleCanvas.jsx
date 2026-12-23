import { useEffect, useRef } from 'react';

export default function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: 0, y: 0 };
    let particles = [];
    let frameId = 0;
    let previousTime = 0;

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * ratio);
      canvas.height = Math.round(window.innerHeight * ratio);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = window.innerWidth < 700 ? 14 : 32;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: 1 + Math.random() * 2.2,
        alpha: 0.18 + Math.random() * 0.58,
        speed: 0.08 + Math.random() * 0.24,
        drift: (Math.random() - 0.5) * 0.16,
      }));
      draw();
    }

    function draw(time = 0) {
      const delta = Math.min((time - previousTime) || 16, 40);
      previousTime = time;
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      const particleColor = getComputedStyle(document.documentElement).getPropertyValue('--particle-rgb').trim() || '255, 54, 68';
      const parallaxX = pointer.x * 11;
      const parallaxY = pointer.y * 9;

      particles.forEach((particle) => {
        if (!reducedMotion) {
          particle.y -= particle.speed * delta * 0.035;
          particle.x += particle.drift * delta * 0.035;
          if (particle.y < -8) particle.y = window.innerHeight + 8;
          if (particle.x < -8) particle.x = window.innerWidth + 8;
          if (particle.x > window.innerWidth + 8) particle.x = -8;
        }

        context.beginPath();
        context.arc(particle.x + parallaxX, particle.y + parallaxY, particle.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(${particleColor}, ${particle.alpha})`;
        context.shadowColor = `rgba(${particleColor}, 0.45)`;
        context.shadowBlur = particle.radius > 2 ? 12 : 7;
        context.fill();
      });

      if (!reducedMotion && document.visibilityState === 'visible') {
        frameId = window.requestAnimationFrame(draw);
      }
    }

    function onPointerMove(event) {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    }

    function onVisibilityChange() {
      window.cancelAnimationFrame(frameId);
      if (document.visibilityState === 'visible' && !reducedMotion) {
        frameId = window.requestAnimationFrame(draw);
      }
    }

    resize();
    if (!reducedMotion) frameId = window.requestAnimationFrame(draw);
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return <canvas className="particle-canvas" ref={canvasRef} aria-hidden="true" />;
}
