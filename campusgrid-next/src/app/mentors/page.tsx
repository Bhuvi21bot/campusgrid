'use client';
import { useState, useMemo } from 'react';
import Layout from '@/components/Layout';
import { IC } from '@/components/Icons';
import { MENTORS } from '@/lib/data';

const EXTRA_MENTORS = [
  { id: '7', name: 'Anika Rao', year: 'Alumni', branch: 'CSE', company: 'Uber (SWE-II)', skills: ['System Design', 'Java', 'Microservices'], rating: 4.9, sessions: 33, available: true, avatar: 'AR', color: '#ec4899', bio: 'Uber engineer. Expert in large-scale system design and backend architecture.' },
  { id: '8', name: 'Varun Patel', year: '4th Year', branch: 'MECH', company: 'DRDO Intern', skills: ['CAD', 'Simulations', 'GATE'], rating: 4.7, sessions: 18, available: true, avatar: 'VP', color: '#f59e0b', bio: 'DRDO intern helping MECH students crack GATE and core engineering placements.' },
  { id: '9', name: 'Neha Joshi', year: 'Alumni', branch: 'IT', company: 'Adobe (PM)', skills: ['Product', 'UX', 'Roadmapping'], rating: 5.0, sessions: 29, available: false, avatar: 'NJ', color: '#8b5cf6', bio: 'Product Manager at Adobe. Helping aspiring PMs with roadmapping and case studies.' },
  { id: '10', name: 'Siddharth Roy', year: '4th Year', branch: 'CSE', company: 'Goldman Sachs (Tech)', skills: ['Finance Tech', 'Python', 'FinTech'], rating: 4.8, sessions: 22, available: true, avatar: 'SR', color: '#14b8a6', bio: 'Goldman Sachs tech analyst. Guiding students interested in FinTech and quant finance.' },
];
const ALL_MENTORS = [...MENTORS, ...EXTRA_MENTORS];
const BRANCHES = ['All', 'CSE', 'ECE', 'IT', 'DS', 'MECH'];
const COMPANIES = ['All', 'Google', 'Microsoft', 'Amazon', 'Qualcomm', 'ISRO', 'Adobe', 'Uber', 'Goldman Sachs'];

export default function MentorsPage() {
  const [q, setQ] = useState('');
  const [branch, setBranch] = useState('All');
  const [company, setCompany] = useState('All');
  const [onlyAvail, setOnlyAvail] = useState(false);
  const [connected, setConnected] = useState<Set<string>>(new Set());
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [chatId, setChatId] = useState<string | null>(null);
  const [chatInput, setChatInput] = useState('');
  const [chatMsgs, setChatMsgs] = useState<Record<string, { from: 'me' | 'them'; text: string }[]>>({});

  const filtered = useMemo(() => ALL_MENTORS.filter(m =>
    (!onlyAvail || m.available) &&
    (branch === 'All' || m.branch === branch) &&
    (company === 'All' || m.company.includes(company)) &&
    (!q || m.name.toLowerCase().includes(q.toLowerCase()) || m.skills.some(s => s.toLowerCase().includes(q.toLowerCase())) || m.branch.toLowerCase().includes(q.toLowerCase()))
  ), [q, branch, company, onlyAvail]);

  const selected = selectedId ? ALL_MENTORS.find(m => m.id === selectedId) : null;

  function sendChat(mentorId: string, name: string) {
    if (!chatInput.trim()) return;
    const msg = chatInput;
    setChatMsgs(prev => ({ ...prev, [mentorId]: [...(prev[mentorId] || []), { from: 'me', text: msg }] }));
    setChatInput('');
    setTimeout(() => {
      setChatMsgs(prev => ({ ...prev, [mentorId]: [...(prev[mentorId] || []), { from: 'them', text: `Thanks for reaching out! I'd be happy to help. What specifically are you looking for guidance on?` }] }));
    }, 900);
  }

  return (
    <Layout>
      {/* Header */}
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', padding: '32px 0', background: 'rgba(13,14,26,0.5)', backdropFilter: 'blur(12px)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div className="section-label">Guidance Network</div>
              <h1 className="section-title" style={{ marginBottom: 6 }}>Mentor Connect</h1>
              <p className="section-sub">Connect with {ALL_MENTORS.length} seniors and alumni for real career guidance.</p>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
<span style={{ padding: '6px 14px', borderRadius: 999, fontSize: 12, fontWeight: 600, background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.4)', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: 6 }}>
                <i className="bi bi-circle-fill" style={{ fontSize: 8 }} /> {ALL_MENTORS.filter(m => m.available).length} available now
              </span>
              <span style={{ padding: '6px 14px', borderRadius: 999, fontSize: 12, fontWeight: 600, background: 'var(--primary-subtle)', border: '1px solid var(--primary)', color: 'var(--primary)' }}>
                {ALL_MENTORS.reduce((a, m) => a + m.sessions, 0)} total sessions
              </span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ minHeight: 'calc(100vh - 200px)', paddingTop: 32, paddingBottom: 48 }}>
        <div className="container">
          {/* Filters */}
          <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 16px', borderRadius: 10, border: '1px solid var(--border-hover)', background: 'rgba(255,255,255,0.04)', flex: 1, minWidth: 220 }}>
              <IC.Search />
              <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search by name, skill, company…" style={{ background: 'none', border: 'none', outline: 'none', color: 'var(--text)', fontSize: 14, width: '100%' }} />
            </div>
            <select value={branch} onChange={e => setBranch(e.target.value)} style={{ padding: '9px 14px', borderRadius: 10, border: '1px solid var(--border-hover)', background: 'rgba(255,255,255,0.04)', color: 'var(--text)', fontSize: 13, cursor: 'pointer', outline: 'none' }}>
              {BRANCHES.map(b => <option key={b} value={b} style={{ background: '#0d0e1a' }}>{b === 'All' ? 'All Branches' : b}</option>)}
            </select>
            <select value={company} onChange={e => setCompany(e.target.value)} style={{ padding: '9px 14px', borderRadius: 10, border: '1px solid var(--border-hover)', background: 'rgba(255,255,255,0.04)', color: 'var(--text)', fontSize: 13, cursor: 'pointer', outline: 'none' }}>
              {COMPANIES.map(c => <option key={c} value={c} style={{ background: '#0d0e1a' }}>{c === 'All' ? 'All Companies' : c}</option>)}
            </select>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 13, color: 'var(--text2)', padding: '9px 14px', borderRadius: 10, border: '1px solid var(--border-hover)', background: 'rgba(255,255,255,0.04)', whiteSpace: 'nowrap' }}>
              <input type="checkbox" checked={onlyAvail} onChange={e => setOnlyAvail(e.target.checked)} style={{ width: 14, height: 14, accentColor: 'var(--primary)' }} />
              Available only
            </label>
          </div>

          <div style={{ marginBottom: 16, color: 'var(--text2)', fontSize: 13 }}>{filtered.length} mentor{filtered.length !== 1 ? 's' : ''} found</div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 16 }}>
            {filtered.map(m => (
              <div key={m.id} className="card" style={{ padding: 22, transition: 'all 0.2s' }}
                onMouseEnter={e => { const d = e.currentTarget as HTMLDivElement; d.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={e => { const d = e.currentTarget as HTMLDivElement; d.style.transform = ''; }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, marginBottom: 14 }}>
                  <div style={{ width: 56, height: 56, borderRadius: 16, background: m.color + '22', border: `2px solid ${m.color}55`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 800, color: m.color, flexShrink: 0 }}>{m.avatar}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 15, color: '#fff', marginBottom: 2 }}>{m.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 2 }}>{m.year} · {m.branch}</div>
                    <div style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 600 }}>{m.company}</div>
                  </div>
                  <span style={{
                    padding: '3px 9px', borderRadius: 999, fontSize: 10, fontWeight: 600, flexShrink: 0,
                    background: m.available ? 'rgba(34,197,94,0.12)' : 'rgba(255,255,255,0.05)',
                    border: `1px solid ${m.available ? 'rgba(34,197,94,0.35)' : 'var(--border)'}`,
                    color: m.available ? 'var(--success)' : 'var(--text3)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                      <i className="bi bi-circle-fill" style={{ fontSize: 7 }} /> {m.available ? 'Available' : 'Busy'}
                    </div>
                  </span>
                </div>
                <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.55, marginBottom: 12 }}>{m.bio}</p>
                {/* Rating */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 12 }}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <i key={i} className={`bi ${i < Math.round(m.rating) ? 'bi-star-fill text-warning' : 'bi-star text-muted opacity-20'}`} style={{ fontSize: 12 }} />
                  ))}
                  <span style={{ fontSize: 12, color: 'var(--text2)', marginLeft: 4 }}>{m.rating} · {m.sessions} sessions</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 14 }}>
                  {m.skills.map(s => <span key={s} style={{ padding: '3px 9px', borderRadius: 6, fontSize: 11, border: '1px solid var(--border-hover)', color: 'var(--text2)' }}>{s}</span>)}
                </div>

                {/* Inline chat */}
                {chatId === m.id && (
                  <div style={{ marginBottom: 12, borderRadius: 10, border: '1px solid var(--border)', overflow: 'hidden' }}>
                    <div style={{ padding: 12, maxHeight: 150, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {!(chatMsgs[m.id]?.length) && <div style={{ fontSize: 12, color: 'var(--text3)', textAlign: 'center', padding: '8px 0' }}>Say hi to {m.name}!</div>}
                      {(chatMsgs[m.id] || []).map((msg, i) => (
                        <div key={i} style={{ alignSelf: msg.from === 'me' ? 'flex-end' : 'flex-start', maxWidth: '80%', padding: '7px 11px', borderRadius: 10, fontSize: 13, lineHeight: 1.4, background: msg.from === 'me' ? 'var(--primary)' : 'rgba(255,255,255,0.07)', color: '#fff', borderBottomRightRadius: msg.from === 'me' ? 2 : 10, borderBottomLeftRadius: msg.from === 'them' ? 2 : 10 }}>{msg.text}</div>
                      ))}
                    </div>
                    <div style={{ display: 'flex', gap: 7, padding: 8, borderTop: '1px solid var(--border)' }}>
                      <input value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendChat(m.id, m.name)} placeholder="Type a message…" style={{ flex: 1, background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)', borderRadius: 7, padding: '6px 10px', color: 'var(--text)', fontSize: 13, outline: 'none' }} />
                      <button className="btn btn-primary btn-sm" onClick={() => sendChat(m.id, m.name)}><IC.Send /></button>
                    </div>
                  </div>
                )}

                <div style={{ display: 'flex', gap: 7 }}>
                  <button className="btn btn-ghost btn-sm" style={{ flex: 1, justifyContent: 'center', fontSize: 11 }} onClick={() => setSelectedId(m.id)}>View Profile</button>
                  <button className={`btn btn-sm ${connected.has(m.id) ? 'btn-outline' : 'btn-primary'}`} style={{ flex: 1, justifyContent: 'center', fontSize: 11, opacity: m.available ? 1 : 0.45, cursor: m.available ? 'pointer' : 'not-allowed' }}
                    disabled={!m.available}
                    onClick={() => m.available && setConnected(prev => { const n = new Set(prev); n.has(m.id) ? n.delete(m.id) : n.add(m.id); return n; })}>
                    {connected.has(m.id) ? <><i className="bi bi-person-check-fill" /> Connected</> : 'Connect'}
                  </button>
                  <button className="btn btn-outline btn-sm btn-icon" style={{ padding: '5px 10px', fontSize: 11 }} onClick={() => setChatId(chatId === m.id ? null : m.id)}>
                    <IC.Chat />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mentor Profile slide-over */}
      {selected && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 300, display: 'flex', justifyContent: 'flex-end' }} onClick={() => setSelectedId(null)}>
          <div style={{ background: 'var(--bg2)', width: 460, height: '100%', borderLeft: '1px solid var(--border)', overflowY: 'auto', padding: 28, display: 'flex', flexDirection: 'column', gap: 20 }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontWeight: 700, fontSize: 16, color: '#fff' }}>Mentor Profile</div>
              <button className="btn btn-ghost btn-icon" onClick={() => setSelectedId(null)}><IC.X /></button>
            </div>
            <div style={{ textAlign: 'center', padding: '28px 0', borderBottom: '1px solid var(--border)' }}>
              <div style={{ width: 80, height: 80, borderRadius: 24, background: selected.color + '22', border: `3px solid ${selected.color}55`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 800, color: selected.color, margin: '0 auto 14px' }}>{selected.avatar}</div>
              <div style={{ fontWeight: 800, fontSize: 20, color: '#fff', marginBottom: 4 }}>{selected.name}</div>
              <div style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 4 }}>{selected.year} · {selected.branch}</div>
              <div style={{ fontSize: 13, color: 'var(--primary)', fontWeight: 600, marginBottom: 12 }}>{selected.company}</div>
              <div style={{ display: 'flex', gap: 4, justifyContent: 'center', marginBottom: 12 }}>
                {Array.from({ length: 5 }).map((_, i) => <i key={i} className={`bi ${i < Math.round(selected.rating) ? 'bi-star-fill text-warning' : 'bi-star text-muted opacity-20'}`} style={{ fontSize: 15 }} />)}
              </div>
              <span style={{ padding: '4px 14px', borderRadius: 999, fontSize: 11, fontWeight: 600, background: selected.available ? 'rgba(34,197,94,0.12)' : 'rgba(255,255,255,0.06)', border: `1px solid ${selected.available ? 'rgba(34,197,94,0.35)' : 'var(--border)'}`, color: selected.available ? 'var(--success)' : 'var(--text3)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <i className="bi bi-circle-fill" style={{ fontSize: 8 }} /> {selected.available ? 'Available for sessions' : 'Currently busy'}
              </span>
            </div>
            {/* About */}
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>About</div>
              <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.7 }}>{selected.bio}</p>
            </div>
            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
              {[['Rating', selected.rating.toFixed(1), 'var(--warning)'], ['Sessions', String(selected.sessions), 'var(--primary)'], ['Years Exp', selected.year === 'Alumni' ? '5+' : '1+', 'var(--success)']].map(([l, v, c]) => (
                <div key={l as string} style={{ padding: '12px', borderRadius: 10, background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)', textAlign: 'center' }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color: c as string }}>{v as string}</div>
                  <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2 }}>{l as string}</div>
                </div>
              ))}
            </div>
            {/* Skills */}
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>Mentorship Topics</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                {selected.skills.map(s => <span key={s} style={{ padding: '5px 12px', borderRadius: 8, fontSize: 12, border: '1px solid var(--border-hover)', color: 'var(--text2)' }}>{s}</span>)}
              </div>
            </div>
            {/* Availability */}
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>Availability</div>
              <div style={{ padding: '12px 14px', borderRadius: 10, background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)', fontSize: 13, color: 'var(--text2)', lineHeight: 1.6 }}>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><i className="bi bi-calendar-event text-primary" /> Weekends: 10am – 1pm</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><i className="bi bi-calendar-event text-primary" /> Weekdays after 7pm</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><i className="bi bi-camera-video-fill text-primary" /> Preferred: Google Meet</div>
                </div>
              </div>
            </div>
            {/* Advice topics */}
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>Advice Areas</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                {['Placement preparation & mock interviews', 'Resume review and LinkedIn profile', 'Project ideas and technical guidance', 'Career path planning'].map(a => (
                  <div key={a} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text2)' }}>
                    <span style={{ color: 'var(--success)' }}><IC.Check /></span>{a}
                  </div>
                ))}
              </div>
            </div>
            {/* Actions */}
            <div style={{ display: 'flex', gap: 10 }}>
              <button className={`btn ${connected.has(selected.id) ? 'btn-outline' : 'btn-primary'}`} style={{ flex: 1, justifyContent: 'center', opacity: selected.available ? 1 : 0.5 }}
                disabled={!selected.available}
                onClick={() => selected.available && setConnected(prev => { const n = new Set(prev); n.has(selected.id) ? n.delete(selected.id) : n.add(selected.id); return n; })}>
                {connected.has(selected.id) ? <><i className="bi bi-person-check-fill" /> Connected</> : 'Connect'}
              </button>
              <button className="btn btn-outline" style={{ flex: 1, justifyContent: 'center' }} onClick={() => { setSelectedId(null); setChatId(selected.id); }}>
                <IC.Chat /> Message
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
