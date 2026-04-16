'use client';
import { useEffect, useRef } from 'react';

function rand(min: number, max: number) { return Math.random() * (max - min) + min; }

export default function ParticleBackground() {
  const ref = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number | null>(null);
  const pts = useRef<{ x:number; y:number; vx:number; vy:number; r:number; grid?:boolean }[]>([]);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;

    function hsl(token: string, alpha: number) {
      const v = getComputedStyle(document.documentElement).getPropertyValue(token).trim();
      return v ? `hsl(${v} / ${alpha})` : `rgba(99,102,241,${alpha})`;
    }

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    const count = Math.floor((canvas.offsetWidth * canvas.offsetHeight) / 16000) + 45;
    pts.current = Array.from({ length: count }, () => ({
      x: rand(0, canvas.offsetWidth), y: rand(0, canvas.offsetHeight),
      vx: rand(-0.25, 0.25), vy: rand(-0.25, 0.25),
      r: rand(1, 2), grid: Math.random() < 0.1,
    }));

    function draw() {
      const w = canvas.offsetWidth, h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);
      for (const p of pts.current) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        if (p.grid) {
          ctx.save(); ctx.translate(p.x, p.y);
          ctx.fillStyle = hsl('--primary', 0.5);
          ctx.fillRect(-4,-4,4,4); ctx.fillRect(-4,1,4,4);
          ctx.fillRect(1,-4,4,4);  ctx.fillRect(1,1,4,4);
          ctx.restore();
        } else {
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
          ctx.fillStyle = hsl('--primary', 0.7); ctx.fill();
        }
      }
      for (let i = 0; i < pts.current.length; i++) {
        for (let j = i+1; j < pts.current.length; j++) {
          const a = pts.current[i], b = pts.current[j];
          const d = Math.sqrt((a.x-b.x)**2 + (a.y-b.y)**2);
          if (d < 110) {
            ctx.strokeStyle = hsl('--primary', 0.12*(1-d/110));
            ctx.lineWidth = 1; ctx.beginPath();
            ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
          }
        }
      }
      animRef.current = requestAnimationFrame(draw);
    }
    draw();
    window.addEventListener('resize', resize);
    return () => { if (animRef.current) cancelAnimationFrame(animRef.current); window.removeEventListener('resize', resize); };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full opacity-[0.55] [filter:blur(0.2px)]" aria-hidden />;
}
