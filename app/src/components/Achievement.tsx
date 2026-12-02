import { useEffect, useRef, useState } from 'react';
import { useReveal } from '@/hooks/useReveal';
import { useLanguage } from '@/i18n/LanguageContext';
import { Users, TrendingUp, Award } from 'lucide-react';

function Counter({ target, duration = 2500 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const { ref, visible } = useReveal<HTMLDivElement>();
  const prefersReduced = useRef(false);

  useEffect(() => {
    prefersReduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  useEffect(() => {
    if (!visible) return;
    if (prefersReduced.current) {
      setCount(target);
      return;
    }
    let startTime: number | null = null;
    let raf: number;

    const animate = (t: number) => {
      if (startTime === null) startTime = t;
      const progress = Math.min((t - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) raf = requestAnimationFrame(animate);
      else setCount(target);
    };

    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [visible, target, duration]);

  return <span ref={ref} className="tabular-nums">{count.toLocaleString()}</span>;
}

export default function Achievement() {
  const { t } = useLanguage();
  const { ref, visible } = useReveal<HTMLDivElement>();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Particle network in background of achievement
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = (canvas.width = canvas.offsetWidth);
    let h = (canvas.height = canvas.offsetHeight);
    const dpr = Math.min(window.devicePixelRatio, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.scale(dpr, dpr);

    const particleCount = 60;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      size: Math.random() * 2 + 0.5,
    }));

    const resize = () => {
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.scale(dpr, dpr);
    };
    window.addEventListener('resize', resize);

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.strokeStyle = `rgba(139, 92, 246, ${(1 - dist / 120) * 0.12})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      for (const p of particles) {
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(196, 181, 253, 0.5)';
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section id="achievement" data-section="projects" className="relative w-full py-32 px-6">
      <div ref={ref} className={`max-w-6xl mx-auto reveal ${visible ? 'visible' : ''}`}>
        {/* Section label */}
        <div className="flex items-center gap-3 mb-6">
          <div className="h-px w-12 bg-accent-electric" />
          <span className="text-xs font-body tracking-[0.3em] uppercase text-accent-lavender">{t.achievement.label}</span>
        </div>

        {/* Main achievement card */}
        <div className="relative rounded-3xl border border-accent-electric/15 bg-cosmic-surface/40 backdrop-blur-sm overflow-hidden">
          {/* Particle network background */}
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-60" />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-accent-electric/5 via-transparent to-accent-electric/5 pointer-events-none" />

          <div className="relative p-8 sm:p-12 md:p-16 lg:p-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left - the number */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Award className="w-4 h-4 text-accent-lavender" />
                  <span className="text-xs font-body tracking-[0.25em] uppercase text-accent-lavender">{t.achievement.badge}</span>
                </div>

                {/* UR MATH project tag */}
                <div className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-electric/25 bg-accent-electric/10">
                  <span className="text-[10px] font-body tracking-[0.2em] uppercase text-text-faint">
                    {t.achievement.projectLabel}
                  </span>
                  <span className="font-display text-xs tracking-[0.15em] uppercase text-accent-lavender">
                    {t.achievement.projectName}
                  </span>
                </div>

                <div className="font-display font-bold leading-none">
                  <span className="text-7xl sm:text-8xl md:text-9xl text-gradient">
                    <Counter target={3000} />{t.achievement.counterSuffix}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl sm:text-3xl text-text-bright leading-tight max-w-md">
                  {t.achievement.headingLead}{' '}
                  <span className="text-gradient-purple">{t.achievement.headingEm}</span>
                </h3>

                <p className="mt-4 font-body text-base text-text-muted leading-relaxed max-w-md">
                  {t.achievement.paragraph}
                </p>
              </div>

              {/* Right - stat cards */}
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-6 rounded-2xl border border-white/5 bg-cosmic-deep/40 backdrop-blur-sm hover:border-accent-electric/20 transition-colors duration-500">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent-electric/15 flex items-center justify-center">
                    <Users className="w-6 h-6 text-accent-lavender" />
                  </div>
                  <div>
                    <p className="font-display text-lg text-text-bright">{t.achievement.card1Title}</p>
                    <p className="font-body text-sm text-text-muted mt-1">
                      {t.achievement.card1Desc}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 rounded-2xl border border-white/5 bg-cosmic-deep/40 backdrop-blur-sm hover:border-accent-electric/20 transition-colors duration-500">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent-electric/15 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-accent-lavender" />
                  </div>
                  <div>
                    <p className="font-display text-lg text-text-bright">{t.achievement.card2Title}</p>
                    <p className="font-body text-sm text-text-muted mt-1">
                      {t.achievement.card2Desc}
                    </p>
                  </div>
                </div>

                {/* Decorative equation */}
                <div className="flex items-center gap-3 px-6 py-4 rounded-2xl border border-dashed border-accent-electric/20">
                  <span className="font-display text-sm text-accent-lavender">∑</span>
                  <span className="font-body text-xs text-text-muted tracking-wide">
                    {t.achievement.equation}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
