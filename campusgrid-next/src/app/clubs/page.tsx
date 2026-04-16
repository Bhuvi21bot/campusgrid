'use client';
import { useState, useMemo } from 'react';
import Layout from '@/components/Layout';
import { IC } from '@/components/Icons';
import { CLUBS } from '@/lib/data';

const EXTRA_CLUBS = [
  { id: '9', name: 'Photography Club', category: 'Arts & Culture', members: 61, icon: 'bi-camera-fill', description: 'Capture campus life through lenses. Weekly photo walks, editing workshops, and annual exhibition.', nextEvent: 'Photo Walk — Apr 5', recruiting: true, tags: ['Photography', 'Editing', 'VSCO'] },
  { id: '10', name: 'Chess Club', category: 'Sports', members: 40, icon: 'bi-pawn-fill', description: 'Strategic board game enthusiasts. Compete in inter-college chess tournaments and FIDE-rated events.', nextEvent: 'Tournament — Apr 14', recruiting: false, tags: ['Chess', 'Strategy', 'Competition'] },
  { id: '11', name: 'ISTE Chapter', category: 'Technical', members: 135, icon: 'bi-gear-fill', description: 'Indian Society for Technical Education campus chapter. Industry talks, workshops, and certifications.', nextEvent: 'Workshop — Mar 28', recruiting: true, tags: ['Engineering', 'ISTE', 'Workshops'] },
  { id: '12', name: 'Toastmasters', category: 'Academic', members: 38, icon: 'bi-mic-fill', description: 'Build public speaking and leadership skills. Weekly meetings, speech contests, and mentoring.', nextEvent: 'Speech Contest — Apr 18', recruiting: true, tags: ['Speaking', 'Leadership', 'Communication'] },
];
const ALL_CLUBS = [...CLUBS, ...EXTRA_CLUBS];
const CATEGORIES = ['All', 'Technical', 'Robotics', 'Entrepreneurship', 'Arts & Culture', 'Sports', 'Academic'];

export default function ClubsPage() {
  const [filter, setFilter] = useState('All');
  const [applied, setApplied] = useState<Set<string>>(new Set());
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [joinForm, setJoinForm] = useState({ name: '', branch: '', reason: '' });
  const [joinDone, setJoinDone] = useState(false);

  const filtered = useMemo(() => filter === 'All' ? ALL_CLUBS : ALL_CLUBS.filter(c => c.category === filter), [filter]);
  const selected = selectedId ? ALL_CLUBS.find(c => c.id === selectedId) : null;

  function handleJoin(id: string) {
    setApplied(prev => { const n = new Set(prev); n.add(id); return n; });
    setJoinDone(true);
    setTimeout(() => { setJoinDone(false); setSelectedId(null); }, 2000);
  }

  return (
    <Layout>
      {/* Header */}
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', padding: '32px 0', background: 'rgba(13,14,26,0.5)', backdropFilter: 'blur(12px)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div className="section-label">Campus Life</div>
              <h1 className="section-title" style={{ marginBottom: 6 }}>Clubs & Societies Hub</h1>
              <p className="section-sub">Explore {ALL_CLUBS.length} clubs across all categories. Find your tribe.</p>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <span style={{ padding: '6px 14px', borderRadius: 999, fontSize: 12, fontWeight: 600, background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.4)', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: 5 }}>
                <IC.Check /> {ALL_CLUBS.filter(c => c.recruiting).length} recruiting now
              </span>
              <span style={{ padding: '6px 14px', borderRadius: 999, fontSize: 12, fontWeight: 600, background: 'var(--primary-subtle)', border: '1px solid var(--primary)', color: 'var(--primary)' }}>
                {ALL_CLUBS.length} clubs
              </span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ minHeight: 'calc(100vh - 200px)', paddingTop: 32, paddingBottom: 48 }}>
        <div className="container">
          {/* Category filter */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 28, flexWrap: 'wrap' }}>
            {CATEGORIES.map(c => (
              <button key={c} className={`filter-pill${filter === c ? ' active' : ''}`} onClick={() => setFilter(c)}>{c}</button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(310px,1fr))', gap: 16 }}>
            {filtered.map(c => (
              <div key={c.id} className="card" style={{ padding: 22, transition: 'all 0.2s', cursor: 'pointer' }}
                onMouseEnter={e => { const d = e.currentTarget as HTMLDivElement; d.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={e => { const d = e.currentTarget as HTMLDivElement; d.style.transform = ''; }}>
                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ fontSize: 34, color: 'var(--primary)' }}>
                      <i className={`bi ${c.icon}`} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 16, color: '#fff' }}>{c.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--text2)' }}>{c.category} · {c.members} members</div>
                    </div>
                  </div>
                  {c.recruiting && (
                    <span style={{ padding: '3px 9px', borderRadius: 999, fontSize: 10, fontWeight: 600, background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.4)', color: 'var(--success)', flexShrink: 0 }}>Recruiting</span>
                  )}
                </div>
                <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.6, marginBottom: 14 }}>{c.description}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 16 }}>
                  {c.tags.map(t => (
                    <span key={t} style={{ padding: '3px 9px', borderRadius: 6, fontSize: 11, border: '1px solid var(--border-hover)', color: 'var(--text2)' }}>{t}</span>
                  ))}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 14, borderTop: '1px solid var(--border)' }}>
                  <span style={{ fontSize: 12, color: 'var(--text2)', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <i className="bi bi-calendar-event" /> {c.nextEvent}
                  </span>
                  <div style={{ display: 'flex', gap: 7 }}>
                    <button className="btn btn-ghost btn-sm" style={{ fontSize: 11, padding: '4px 10px' }} onClick={() => setSelectedId(c.id === selectedId ? null : c.id)}>View Club</button>
                    <button className={`btn btn-sm ${applied.has(c.id) ? 'btn-outline' : c.recruiting ? 'btn-primary' : 'btn-outline'}`}
                      style={{ fontSize: 11, padding: '4px 10px', opacity: c.recruiting ? 1 : 0.5, cursor: c.recruiting ? 'pointer' : 'default' }}
                      onClick={() => c.recruiting && setSelectedId(c.id)}>
                      {applied.has(c.id) ? '✓ Applied' : c.recruiting ? 'Apply' : 'Closed'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Club Detail slide-over */}
      {selected && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 300, display: 'flex', justifyContent: 'flex-end' }} onClick={() => { setSelectedId(null); setJoinDone(false); }}>
          <div style={{ background: 'var(--bg2)', width: 460, height: '100%', borderLeft: '1px solid var(--border)', overflowY: 'auto', padding: 28, display: 'flex', flexDirection: 'column', gap: 20 }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontWeight: 700, fontSize: 16, color: '#fff' }}>Club Details</div>
              <button className="btn btn-ghost btn-icon" onClick={() => { setSelectedId(null); setJoinDone(false); }}><IC.X /></button>
            </div>
            {/* Club header */}
            <div style={{ textAlign: 'center', padding: '28px 0', borderBottom: '1px solid var(--border)' }}>
              <div style={{ fontSize: 56, marginBottom: 14, color: 'var(--primary)' }}>
                <i className={`bi ${selected.icon}`} />
              </div>
              <div style={{ fontWeight: 800, fontSize: 22, color: '#fff', marginBottom: 4 }}>{selected.name}</div>
              <div style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 14 }}>{selected.category} · {selected.members} members</div>
              {selected.recruiting && <span style={{ padding: '4px 14px', borderRadius: 999, fontSize: 11, fontWeight: 600, background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.4)', color: 'var(--success)' }}>Actively Recruiting</span>}
            </div>
            {/* Description */}
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>About</div>
              <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.7 }}>{selected.description}</p>
            </div>
            {/* Tags */}
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>Focus Areas</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                {selected.tags.map(t => (
                  <span key={t} style={{ padding: '5px 12px', borderRadius: 8, fontSize: 12, border: '1px solid var(--border-hover)', color: 'var(--text2)' }}>{t}</span>
                ))}
              </div>
            </div>
            {/* Upcoming events */}
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>Upcoming Events</div>
              <div style={{ padding: '14px', borderRadius: 10, background: 'rgba(79,110,247,0.08)', border: '1px solid rgba(79,110,247,0.2)' }}>
                <div style={{ fontWeight: 600, fontSize: 14, color: '#fff' }}>{selected.nextEvent.split(' — ')[0]}</div>
                <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <i className="bi bi-calendar-event" /> {selected.nextEvent.split(' — ')[1] || 'TBD'} · Open to all members
                </div>
              </div>
            </div>
            {/* Achievements (simulated) */}
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>Achievements</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  { icon: 'bi-trophy-fill', text: 'National Level Winner 2024' },
                  { icon: 'bi-award-fill', text: 'Best Campus Club Award' },
                  { icon: 'bi-megaphone-fill', text: '500+ events organized' }
                ].map((a, idx) => (
                  <div key={idx} style={{ fontSize: 13, color: 'var(--text2)', padding: '10px 14px', borderRadius: 10, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
                    <i className={`bi ${a.icon} text-primary`} /> {a.text}
                  </div>
                ))}
              </div>
            </div>
            {/* Join form */}
            {selected.recruiting && !applied.has(selected.id) && (
              <div style={{ borderTop: '1px solid var(--border)', paddingTop: 20 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 14 }}>Join Application</div>
                {joinDone ? (
                  <div style={{ padding: '14px', borderRadius: 10, background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.4)', color: 'var(--success)', textAlign: 'center', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                    <i className="bi bi-check-circle-fill" /> Application submitted!
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <input className="input" placeholder="Your name" value={joinForm.name} onChange={e => setJoinForm(f => ({ ...f, name: e.target.value }))} />
                    <input className="input" placeholder="Branch & Year" value={joinForm.branch} onChange={e => setJoinForm(f => ({ ...f, branch: e.target.value }))} />
                    <textarea className="input" placeholder="Why do you want to join?" rows={3} value={joinForm.reason} onChange={e => setJoinForm(f => ({ ...f, reason: e.target.value }))} style={{ resize: 'vertical' }} />
                    <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => handleJoin(selected.id)} disabled={!joinForm.name || !joinForm.branch}>
                      Submit Application
                    </button>
                  </div>
                )}
              </div>
            )}
            {applied.has(selected.id) && (
              <div style={{ padding: '14px', borderRadius: 10, background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.4)', color: 'var(--success)', textAlign: 'center', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                <i className="bi bi-check-circle-fill" /> You have applied to {selected.name}
              </div>
            )}
          </div>
        </div>
      )}
    </Layout>
  );
}
