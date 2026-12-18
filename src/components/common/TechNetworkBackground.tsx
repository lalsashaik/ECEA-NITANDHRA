import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTheme } from '@/contexts/ThemeContext';

interface LightMote {
  x: number;
  y: number;
  r: number;
  vy: number;
  swayAmp: number;
  swaySpeed: number;
  phase: number;
  alpha: number;
  hue: 'azure' | 'gold' | 'indigo';
}

interface DarkNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

export function TechNetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let motes: LightMote[] = [];
    let darkNodes: DarkNode[] = [];
    let time = 0;

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const moteCount = width < 768 ? 20 : 38;
      const hues: LightMote['hue'][] = ['azure', 'gold', 'indigo'];
      motes = Array.from({ length: moteCount }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 6 + 2.5,
        vy: Math.random() * 0.25 + 0.12,
        swayAmp: Math.random() * 0.35 + 0.15,
        swaySpeed: Math.random() * 0.008 + 0.004,
        phase: Math.random() * Math.PI * 2,
        alpha: Math.random() * 0.35 + 0.18,
        hue: hues[i % hues.length],
      }));

      const darkCount = width < 768 ? 24 : 52;
      darkNodes = Array.from({ length: darkCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.36,
        vy: (Math.random() - 0.5) * 0.36,
        r: Math.random() * 1.4 + 1.1,
      }));
    };

    setup();
    window.addEventListener('resize', setup);

    const drawLightDivine = (animate: boolean) => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      ctx.clearRect(0, 0, width, height);

      if (animate) time += 0.012;

      // Flowing translucent silk aurora waves
      const ribbons = [
        {
          yBase: height * 0.28,
          amp: 42,
          freq: 0.0022,
          speed: 0.85,
          colorTop: 'rgba(59, 130, 246, 0.065)',
          colorBottom: 'rgba(59, 130, 246, 0.0)',
        },
        {
          yBase: height * 0.52,
          amp: 52,
          freq: 0.0017,
          speed: -0.65,
          colorTop: 'rgba(14, 165, 233, 0.055)',
          colorBottom: 'rgba(14, 165, 233, 0.0)',
        },
        {
          yBase: height * 0.72,
          amp: 36,
          freq: 0.0026,
          speed: 0.5,
          colorTop: 'rgba(245, 158, 11, 0.045)',
          colorBottom: 'rgba(245, 158, 11, 0.0)',
        },
      ];

      for (const r of ribbons) {
        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let x = 0; x <= width; x += 28) {
          const y =
            r.yBase +
            Math.sin(x * r.freq + time * r.speed) * r.amp +
            Math.cos(x * r.freq * 0.6 - time * r.speed * 0.7) * (r.amp * 0.45);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, r.yBase - r.amp, 0, height);
        grad.addColorStop(0, r.colorTop);
        grad.addColorStop(0.55, r.colorBottom);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // Soft luminous rising bokeh motes
      for (const m of motes) {
        if (animate) {
          m.y -= m.vy;
          m.phase += m.swaySpeed;
          m.x += Math.sin(m.phase) * m.swayAmp;

          if (m.y < -20) {
            m.y = height + 20;
            m.x = Math.random() * width;
          }
          if (m.x < -20) m.x = width + 20;
          if (m.x > width + 20) m.x = -20;
        }

        const rgb =
          m.hue === 'gold'
            ? '245, 158, 11'
            : m.hue === 'indigo'
              ? '99, 102, 241'
              : '14, 165, 233';

        const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 2.4);
        grad.addColorStop(0, `rgba(${rgb}, ${(m.alpha * 0.95).toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(${rgb}, ${(m.alpha * 0.38).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r * 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawDarkConstellation = (animate: boolean) => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      ctx.clearRect(0, 0, width, height);

      const maxDist = width < 768 ? 115 : 155;

      for (let i = 0; i < darkNodes.length; i++) {
        const d = darkNodes[i];
        if (animate) {
          d.x += d.vx;
          d.y += d.vy;
          if (d.x < 0 || d.x > width) d.vx *= -1;
          if (d.y < 0 || d.y > height) d.vy *= -1;
        }

        ctx.fillStyle = 'rgba(56, 189, 248, 0.36)';
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < darkNodes.length; j++) {
          const other = darkNodes[j];
          const dist = Math.hypot(d.x - other.x, d.y - other.y);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.16;
            ctx.strokeStyle = `rgba(34, 211, 238, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(d.x, d.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }
      }
    };

    const renderFrame = (animate: boolean) => {
      if (resolvedTheme === 'light') {
        drawLightDivine(animate);
      } else {
        drawDarkConstellation(animate);
      }
    };

    if (prefersReduced) {
      renderFrame(false);
    } else {
      const loop = () => {
        if (!document.hidden) {
          renderFrame(true);
        }
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.removeEventListener('resize', setup);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [resolvedTheme, prefersReduced]);

  const isLight = resolvedTheme === 'light';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {isLight ? (
        <>
          {/* Serene pearlescent aurora washes for Light Theme */}
          <motion.div
            animate={
              prefersReduced
                ? undefined
                : { x: [0, 36, -18, 0], y: [0, 22, -14, 0], scale: [1, 1.06, 0.97, 1] }
            }
            transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -left-32 -top-32 h-[34rem] w-[34rem] rounded-full bg-sky-300/20 blur-3xl"
          />
          <motion.div
            animate={
              prefersReduced
                ? undefined
                : { x: [0, -32, 20, 0], y: [0, -24, 18, 0], scale: [1, 0.96, 1.05, 1] }
            }
            transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -right-28 top-1/4 h-[32rem] w-[32rem] rounded-full bg-indigo-200/25 blur-3xl"
          />
          <motion.div
            animate={
              prefersReduced
                ? undefined
                : { x: [0, 24, -28, 0], y: [0, -18, 12, 0] }
            }
            transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-[-8rem] left-1/3 h-[28rem] w-[28rem] rounded-full bg-amber-200/20 blur-3xl"
          />
        </>
      ) : (
        <>
          <div className="absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-blue-600/[0.12] blur-3xl" />
          <div className="absolute -right-24 top-1/3 h-[26rem] w-[26rem] rounded-full bg-cyan-400/[0.1] blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-[22rem] w-[22rem] rounded-full bg-blue-500/[0.08] blur-3xl" />
        </>
      )}

      <canvas ref={canvasRef} className="relative z-10 h-full w-full" />
    </div>
  );
}
