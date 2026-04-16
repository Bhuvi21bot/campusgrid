'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useRef, useState, useEffect, useCallback } from 'react';

const NAV = [
  { label: 'Home', href: '/' },
  { label: 'Network', href: '/network' },
  { label: 'Clubs', href: '/clubs' },
  { label: 'Opportunities', href: '/opportunities' },
  { label: 'Mentor Connect', href: '/mentors' },
  { label: 'Dashboard', href: '/dashboard' },
];

/* ─── Particle canvas (reusable) ─── */
export function ParticleCanvas({ style }: { style?: React.CSSProperties }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  useEffect(() => {
    const canvas = ref.current!;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    const rand = (a: number, b: number) => Math.random() * (b - a) + a;
    function resize() {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    const count = Math.floor((canvas.offsetWidth * canvas.offsetHeight) / 14000) + 50;
    const pts = Array.from({ length: count }, () => ({
      x: rand(0, canvas.offsetWidth), y: rand(0, canvas.offsetHeight),
      vx: rand(-0.18, 0.18), vy: rand(-0.18, 0.18),
      r: rand(0.8, 1.8), grid: Math.random() < 0.12,
    }));
    function draw() {
      const W = canvas.offsetWidth, H = canvas.offsetHeight;
      ctx.clearRect(0, 0, W, H);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        if (p.grid) {
          ctx.save(); ctx.translate(p.x, p.y);
          ctx.fillStyle = 'rgba(79,110,247,0.45)';
          ctx.fillRect(-4, -4, 4, 4); ctx.fillRect(-4, 1, 4, 4);
          ctx.fillRect(1, -4, 4, 4); ctx.fillRect(1, 1, 4, 4);
          ctx.restore();
        } else {
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(79,110,247,0.55)'; ctx.fill();
        }
      }
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j];
        const dx = a.x - b.x, dy = a.y - b.y, d = Math.sqrt(dx * dx + dy * dy);
        if (d < 120) {
          ctx.strokeStyle = `rgba(79,110,247,${0.1 * (1 - d / 120)})`;
          ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      animRef.current = requestAnimationFrame(draw);
    }
    draw();
    window.addEventListener('resize', resize);
    return () => { cancelAnimationFrame(animRef.current); window.removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={ref} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.6, pointerEvents: 'none', ...style }} aria-hidden />;
}

/* ─── Campus AI chat ─── */
interface Msg { role: 'user' | 'ai'; text: string }
const QUICK = ['How do I join a club?', 'Best tips for internship?', 'Explain revaluation process', 'Find me a mentor for DSA'];

function CampusAI() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ role: 'ai', text: "Hi! I'm Campus AI. Ask me anything about clubs, opportunities, academics, mentors, or campus life!" }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs]);

  const send = useCallback(async (text: string) => {
    if (!text.trim() || loading) return;
    setMsgs(m => [...m, { role: 'user', text }]);
    setInput(''); setLoading(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...msgs, { role: 'user', content: text }].map(m => ({ role: m.role === 'ai' ? 'assistant' : 'user', content: (m as Msg).text })) }),
      });
      const data = await res.json();
      setMsgs(m => [...m, { role: 'ai', text: data.message || "Sorry, something went wrong." }]);
    } catch {
      setMsgs(m => [...m, { role: 'ai', text: "I'm having trouble connecting. Please try again!" }]);
    }
    setLoading(false);
  }, [msgs, loading]);

  return (
    <>
      {open && (
        <div className="chat-panel fade-in">
          <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(79,110,247,0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg,var(--primary),var(--accent))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <i className="bi bi-stars text-white text-sm" />
              </span>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14 }}>Campus AI</div>
                <div style={{ fontSize: 11, color: 'var(--success)' }}>● Online</div>
              </div>
            </div>
            <button className="btn btn-ghost btn-icon" onClick={() => setOpen(false)}><i className="bi bi-x-lg" /></button>
          </div>
          {msgs.length === 1 && (
            <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)' }}>
              <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 8 }}>Quick questions:</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                {QUICK.map(q => (
                  <button key={q} className="btn btn-ghost" style={{ justifyContent: 'flex-start', fontSize: 12, padding: '6px 10px', textAlign: 'left' }} onClick={() => send(q)}>{q}</button>
                ))}
              </div>
            </div>
          )}
          <div className="chat-messages">
            {msgs.map((m, i) => (
              <div key={i} className={`chat-msg ${m.role}`} style={{ whiteSpace: 'pre-wrap' }}>{m.text}</div>
            ))}
            {loading && (
              <div className="chat-msg ai">
                <span className="typing-dot" />{' '}<span className="typing-dot" />{' '}<span className="typing-dot" />
              </div>
            )}
            <div ref={endRef} />
          </div>
          <div className="chat-input-row">
            <input className="input" placeholder="Ask anything about campus…" value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && send(input)}
              style={{ flex: 1 }} />
            <button className="btn btn-primary btn-icon" onClick={() => send(input)} disabled={!input.trim() || loading}>
              <i className="bi bi-send-fill" />
            </button>
          </div>
        </div>
      )}
      <button className="fab-ai" onClick={() => setOpen(o => !o)}>
        <i className="bi bi-stars" /> Campus AI
      </button>
    </>
  );
}

/* ─── Main Layout ─── */
export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const saved = localStorage.getItem('theme') as 'dark' | 'light';
    if (saved) {
      setTheme(saved);
      document.documentElement.setAttribute('data-theme', saved);
    } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
      setTheme('light');
      document.documentElement.setAttribute('data-theme', 'light');
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('theme', next);
    document.documentElement.setAttribute('data-theme', next);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      {/* Global Background */}
      <div style={{ position: 'fixed', inset: 0, zIndex: -1, background: 'var(--bg)' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle, rgba(79,110,247,0.12) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <ParticleCanvas style={{ opacity: 0.4 }} />
        <div style={{ position: 'absolute', top: '10%', right: '5%', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(79,110,247,0.15) 0%, transparent 70%)', pointerEvents: 'none', filter: 'blur(60px)' }} />
        <div style={{ position: 'absolute', bottom: '10%', left: '5%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,92,246,0.1) 0%, transparent 70%)', pointerEvents: 'none', filter: 'blur(50px)' }} />
      </div>

      {/* Navbar */}
      <nav className="nav">
        <div className="container">
          <div className="nav-inner">
            <Link href="/" className="nav-logo" style={{ textDecoration: 'none', color: 'inherit' }}>
              <span className="nav-logo-icon" style={{ background: 'var(--primary-subtle)', border: '1px solid var(--primary)' }}><i className="bi bi-grid-fill text-sm" style={{ color: 'var(--primary)' }} /></span>
              CampusGrid
            </Link>
            <div className="nav-links">
              {NAV.map(n => (
                <Link key={n.href} href={n.href}
                  className={`nav-link${pathname === n.href ? ' active' : ''}`}
                  style={{ textDecoration: 'none' }}>
                  {n.label}
                </Link>
              ))}
            </div>
            <div className="nav-actions">
              <Link href="/revaluation" className="nav-link" style={{ fontSize: 13, gap: 5, display: 'inline-flex', alignItems: 'center' }}>
                <i className="bi bi-file-earmark-text" /> Revaluation
              </Link>
              <button className="btn btn-ghost btn-icon" onClick={toggleTheme} style={{ width: 36, height: 36, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border)', borderRadius: 10 }}>
                <i className={`bi ${theme === 'dark' ? 'bi-sun-fill' : 'bi-moon-stars-fill'}`} />
              </button>
              <Link href="/account" className="btn btn-primary" style={{ fontSize: 13, padding: '8px 16px', borderRadius: 10, textDecoration: 'none', gap: 6, display: 'inline-flex', alignItems: 'center' }}>
                <i className="bi bi-person-circle" /> Account
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Page content */}
      <main style={{ flex: 1 }}>
        {children}
      </main>

      {/* Footer */}
      <footer style={{ background: 'rgba(8,9,15,0.75)', backdropFilter: 'blur(10px)', borderTop: '1px solid rgba(255,255,255,0.07)', padding: '48px 0 32px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 40, marginBottom: 40 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700, fontSize: 17, marginBottom: 16 }}>
                <span className="nav-logo-icon"><i className="bi bi-grid-fill text-sm" /></span> CampusGrid
              </div>
              <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.7 }}>Connect. Discover. Grow.<br />Your entire campus ecosystem in one grid.</p>
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 12, marginBottom: 16, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Pages</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {NAV.map(n => (
                  <Link key={n.href} href={n.href} style={{ fontSize: 14, color: 'var(--text2)', textDecoration: 'none' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--text)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--text2)')}>
                    {n.label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 12, marginBottom: 16, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Quick Links</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <Link href="/auth" style={{ fontSize: 14, color: 'var(--primary)', textDecoration: 'none' }}>Sign In / Register</Link>
                <Link href="/dashboard" style={{ fontSize: 14, color: 'var(--text2)', textDecoration: 'none' }}>Submit Revaluation</Link>
                <Link href="/mentors" style={{ fontSize: 14, color: 'var(--text2)', textDecoration: 'none' }}>Find a Mentor</Link>
                <Link href="/clubs" style={{ fontSize: 14, color: 'var(--text2)', textDecoration: 'none' }}>Join a Club</Link>
              </div>
            </div>
          </div>
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <span style={{ fontSize: 13, color: 'var(--text3)' }}>© {new Date().getFullYear()} CampusGrid. All rights reserved.</span>
            <span style={{ fontSize: 13, color: 'var(--text3)' }}>Built for Indian engineering students</span>
          </div>
        </div>
      </footer>

      {/* Floating AI */}
      <CampusAI />
    </div>
  );
}
