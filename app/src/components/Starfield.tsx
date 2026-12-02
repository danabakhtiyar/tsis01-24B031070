import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  z: number;
  size: number;
  opacity: number;
  twinkleSpeed: number;
  twinklePhase: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let dpr = Math.min(window.devicePixelRatio, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.scale(dpr, dpr);

    const starCount = Math.min(220, Math.floor((width * height) / 6000));
    const stars: Star[] = [];
    const shootingStars: ShootingStar[] = [];

    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random() * 0.8 + 0.2,
        size: Math.random() * 1.5 + 0.3,
        opacity: Math.random() * 0.6 + 0.2,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        twinklePhase: Math.random() * Math.PI * 2,
      });
    }

    let mx = width / 2;
    let my = height / 2;
    const handleMouse = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };
    window.addEventListener('mousemove', handleMouse);

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.scale(dpr, dpr);
    };
    window.addEventListener('resize', handleResize);

    let lastShooting = 0;
    let frame = 0;

    const render = (t: number) => {
      frame++;
      ctx.clearRect(0, 0, width, height);

      // nebula gradient
      const grad = ctx.createRadialGradient(
        mx, my, 0,
        mx, my, Math.max(width, height) * 0.6
      );
      grad.addColorStop(0, 'rgba(139, 92, 246, 0.03)');
      grad.addColorStop(0.5, 'rgba(139, 92, 246, 0.01)');
      grad.addColorStop(1, 'rgba(5, 5, 13, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // stars
      for (const s of stars) {
        s.twinklePhase += s.twinkleSpeed;
        const twinkle = (Math.sin(s.twinklePhase) + 1) / 2;
        const op = s.opacity * (0.4 + twinkle * 0.6);

        // parallax based on mouse
        const px = s.x + ((mx - width / 2) * s.z * 0.02);
        const py = s.y + ((my - height / 2) * s.z * 0.02);

        ctx.beginPath();
        ctx.arc(px, py, s.size * s.z, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 243, 255, ${op})`;
        ctx.fill();

        // glow for larger stars
        if (s.size > 1) {
          ctx.beginPath();
          ctx.arc(px, py, s.size * s.z * 3, 0, Math.PI * 2);
          const glowGrad = ctx.createRadialGradient(px, py, 0, px, py, s.size * s.z * 3);
          glowGrad.addColorStop(0, `rgba(196, 181, 253, ${op * 0.3})`);
          glowGrad.addColorStop(1, 'rgba(196, 181, 253, 0)');
          ctx.fillStyle = glowGrad;
          ctx.fill();
        }
      }

      // shooting stars
      if (t - lastShooting > 4000 + Math.random() * 6000) {
        lastShooting = t;
        const startX = Math.random() * width * 0.7;
        const startY = Math.random() * height * 0.4;
        const angle = Math.PI / 4 + (Math.random() - 0.5) * 0.3;
        const speed = 6 + Math.random() * 4;
        shootingStars.push({
          x: startX,
          y: startY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 60,
        });
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const ss = shootingStars[i];
        ss.x += ss.vx;
        ss.y += ss.vy;
        ss.life++;

        const lifeRatio = ss.life / ss.maxLife;
        const alpha = Math.sin(lifeRatio * Math.PI);

        const tailLen = 80;
        const tailX = ss.x - ss.vx * (tailLen / 6);
        const tailY = ss.y - ss.vy * (tailLen / 6);

        const tailGrad = ctx.createLinearGradient(ss.x, ss.y, tailX, tailY);
        tailGrad.addColorStop(0, `rgba(196, 181, 253, ${alpha * 0.8})`);
        tailGrad.addColorStop(1, 'rgba(196, 181, 253, 0)');

        ctx.strokeStyle = tailGrad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(ss.x, ss.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(ss.x, ss.y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 243, 255, ${alpha})`;
        ctx.fill();

        if (ss.life >= ss.maxLife) {
          shootingStars.splice(i, 1);
        }
      }

      requestAnimationFrame(render);
    };

    requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouse);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
