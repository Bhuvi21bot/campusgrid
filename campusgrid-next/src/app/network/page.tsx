'use client';
import { useState, useMemo } from 'react';
import Layout from '@/components/Layout';
import { IC } from '@/components/Icons';
import { STUDENTS } from '@/lib/data';
import Link from 'next/link';

const EXTRA_STUDENTS = [
  { id: '9', name: 'Ishaan Bose', branch: 'CSE', year: '1st', cgpa: 8.5, location: 'Kolkata', bio: 'Fresher diving into web dev and open source.', skills: ['HTML', 'CSS', 'JavaScript'], avatar: 'IB', color: '#f43f5e', open: true, connections: 22 },
  { id: '10', name: 'Tanvi Kulkarni', branch: 'IT', year: '2nd', cgpa: 8.7, location: 'Nagpur', bio: 'UI/UX designer who codes. Figma to React.', skills: ['Figma', 'React', 'CSS'], avatar: 'TK', color: '#a78bfa', open: true, connections: 48 },
  { id: '11', name: 'Rahul Kumar', branch: 'CSE', year: '3rd', cgpa: 8.9, location: 'Bhopal', bio: 'Full-stack dev building CampusGrid itself!', skills: ['Next.js', 'Node', 'MongoDB'], avatar: 'RK', color: '#4f6ef7', open: true, connections: 94 },
  { id: '12', name: 'Ananya Singh', branch: 'MECH', year: '4th', cgpa: 8.1, location: 'Lucknow', bio: 'Placed @ Tata Motors. Robotics researcher.', skills: ['MATLAB', 'CAD', 'Python'], avatar: 'AS', color: '#f59e0b', open: false, connections: 63 },
];
const ALL_STUDENTS = [...STUDENTS, ...EXTRA_STUDENTS];

const SKILLS = ['React', 'Python', 'ML', 'VLSI', 'DSA', 'Go', 'Figma', 'Node', 'PyTorch'];
const YEARS = ['All', '1st', '2nd', '3rd', '4th'];
const BRANCHES = ['All', 'CSE', 'ECE', 'IT', 'DS', 'MECH'];

export default function NetworkPage() {
  const [q, setQ] = useState('');
  const [branch, setBranch] = useState('All');
  const [year, setYear] = useState('All');
  const [skillF, setSkillF] = useState('');
  const [connected, setConnected] = useState<Set<string>>(new Set());
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = useMemo(() => ALL_STUDENTS.filter(s =>
    (branch === 'All' || s.branch === branch) &&
    (year === 'All' || s.year === year) &&
    (!skillF || s.skills.some(sk => sk.toLowerCase().includes(skillF.toLowerCase()))) &&
    (!q || s.name.toLowerCase().includes(q.toLowerCase()) || s.skills.some(sk => sk.toLowerCase().includes(q.toLowerCase())) || s.branch.toLowerCase().includes(q.toLowerCase()))
  ), [q, branch, year, skillF]);

  const selected = selectedId ? ALL_STUDENTS.find(s => s.id === selectedId) : null;

  return (
    <Layout>
      {/* Page Header */}
      <div style={{ borderBottom: '1px solid rgba(2, 6, 59, 0.2)', padding: '32px 0', background: 'rgba(2, 6, 59, 0.2)', backdropFilter: 'blur(1px)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div className="section-label">Discover</div>
              <h1 className="section-title" style={{ marginBottom: 6 }}>Student Network</h1>
              <p className="section-sub">Connect with {ALL_STUDENTS.length} students across all branches and years.</p>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <span style={{ padding: '6px 14px', borderRadius: 999, fontSize: 12, fontWeight: 600, background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.4)', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: 5 }}>
                <IC.Check /> {ALL_STUDENTS.filter(s => s.open).length} open to connect
              </span>
              <span style={{ padding: '6px 14px', borderRadius: 999, fontSize: 12, fontWeight: 600, background: 'var(--primary-subtle)', border: '1px solid var(--primary)', color: 'var(--primary)' }}>
                {ALL_STUDENTS.length} total
              </span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ minHeight: 'calc(100vh - 200px)', paddingTop: 32, paddingBottom: 40 }}>
        <div className="container" style={{ paddingTop: 32, paddingBottom: 40 }}>
          {/* Search + Filters row */}
          <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 16px', borderRadius: 10, border: '1px solid var(--border-hover)', background: 'rgba(255,255,255,0.04)', flex: '1', minWidth: 240 }}>
              <IC.Search />
              <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search by name, skill, or branch…" style={{ background: 'none', border: 'none', outline: 'none', color: 'var(--text)', fontSize: 14, width: '100%' }} />
            </div>
            <select value={branch} onChange={e => setBranch(e.target.value)} style={{ padding: '9px 14px', borderRadius: 10, border: '1px solid var(--border-hover)', background: 'rgba(255,255,255,0.04)', color: 'var(--text)', fontSize: 13, cursor: 'pointer', outline: 'none' }}>
              {BRANCHES.map(b => <option key={b} value={b} style={{ background: '#0d0e1a' }}>{b === 'All' ? 'All Branches' : b}</option>)}
            </select>
            <select value={year} onChange={e => setYear(e.target.value)} style={{ padding: '9px 14px', borderRadius: 10, border: '1px solid var(--border-hover)', background: 'rgba(255,255,255,0.04)', color: 'var(--text)', fontSize: 13, cursor: 'pointer', outline: 'none' }}>
              {YEARS.map(y => <option key={y} value={y} style={{ background: '#0d0e1a' }}>{y === 'All' ? 'All Years' : y + ' Year'}</option>)}
            </select>
            <select value={skillF} onChange={e => setSkillF(e.target.value)} style={{ padding: '9px 14px', borderRadius: 10, border: '1px solid var(--border-hover)', background: 'rgba(255,255,255,0.04)', color: 'var(--text)', fontSize: 13, cursor: 'pointer', outline: 'none' }}>
              <option value="" style={{ background: '#0d0e1a' }}>All Skills</option>
              {SKILLS.map(s => <option key={s} value={s} style={{ background: '#0d0e1a' }}>{s}</option>)}
            </select>
          </div>

          <div style={{ marginBottom: 16, color: 'var(--text2)', fontSize: 13 }}>{filtered.length} student{filtered.length !== 1 ? 's' : ''} found</div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 16 }}>
            {filtered.map(s => (
              <div key={s.id} className="card" style={{ padding: 22, cursor: 'pointer', transition: 'all 0.2s' }}
                onMouseEnter={e => { const d = e.currentTarget as HTMLDivElement; d.style.transform = 'translateY(-2px)'; d.style.borderColor = 'rgba(255,255,255,0.15)'; }}
                onMouseLeave={e => { const d = e.currentTarget as HTMLDivElement; d.style.transform = ''; d.style.borderColor = ''; }}>
                {/* Card Header */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, marginBottom: 14 }}>
                  <div style={{ width: 52, height: 52, borderRadius: 14, background: s.color + '22', border: `2px solid ${s.color}55`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 800, color: s.color, flexShrink: 0 }}>{s.avatar}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: 15, color: '#fff', marginBottom: 2 }}>{s.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text2)' }}>{s.branch} · {s.year} Year</div>
                    <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 1, display: 'flex', alignItems: 'center', gap: 4 }}>
                      <i className="bi bi-geo-alt-fill" /> {s.location}
                    </div>
                  </div>
                  <span style={{
                    padding: '3px 9px', borderRadius: 999, fontSize: 10, fontWeight: 600, flexShrink: 0,
                    background: s.open ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.1)',
                    border: `1px solid ${s.open ? 'rgba(34,197,94,0.35)' : 'rgba(239,68,68,0.35)'}`,
                    color: s.open ? 'var(--success)' : 'var(--danger)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                      <i className="bi bi-circle-fill" style={{ fontSize: 7 }} /> {s.open ? 'Open' : 'Busy'}
                    </div>
                  </span>
                </div>
                <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.55, marginBottom: 12 }}>{s.bio}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 14 }}>
                  {s.skills.map(sk => (
                    <span key={sk} style={{ padding: '3px 9px', borderRadius: 6, fontSize: 11, border: '1px solid var(--border-hover)', color: 'var(--text2)', background: 'rgba(255,255,255,0.03)' }}>{sk}</span>
                  ))}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '1px solid var(--border)' }}>
                  <div style={{ fontSize: 12, color: 'var(--text3)' }}>
                    <span style={{ color: 'var(--text2)', fontWeight: 600 }}>{s.connections}</span> connections · <span style={{ color: 'var(--primary)' }}>{s.cgpa}</span> CGPA
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="btn btn-ghost btn-sm" style={{ fontSize: 11, padding: '4px 10px' }} onClick={() => setSelectedId(s.id === selectedId ? null : s.id)}>Profile</button>
                    <button className={`btn btn-sm ${connected.has(s.id) ? 'btn-outline' : 'btn-primary'}`}
                      style={{ fontSize: 11, padding: '4px 10px', opacity: s.open ? 1 : 0.45, cursor: s.open ? 'pointer' : 'not-allowed' }}
                      disabled={!s.open}
                      onClick={() => { if (s.open) { setConnected(prev => { const n = new Set(prev); n.has(s.id) ? n.delete(s.id) : n.add(s.id); return n; }); } }}>
                      {connected.has(s.id) ? <><i className="bi bi-person-check-fill" /> Connected</> : 'Connect'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Profile slide-over */}
      {selected && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 300, display: 'flex', justifyContent: 'flex-end' }} onClick={() => setSelectedId(null)}>
          <div style={{ background: 'var(--bg2)', width: 420, height: '100%', borderLeft: '1px solid var(--border)', overflowY: 'auto', padding: 28, display: 'flex', flexDirection: 'column', gap: 20 }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontWeight: 700, fontSize: 16, color: '#fff' }}>Student Profile</div>
              <button className="btn btn-ghost btn-icon" onClick={() => setSelectedId(null)}><IC.X /></button>
            </div>
            {/* Profile header */}
            <div style={{ textAlign: 'center', padding: '24px 0', borderBottom: '1px solid var(--border)' }}>
              <div style={{ width: 80, height: 80, borderRadius: 24, background: selected.color + '22', border: `3px solid ${selected.color}55`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 800, color: selected.color, margin: '0 auto 14px' }}>{selected.avatar}</div>
              <div style={{ fontWeight: 800, fontSize: 20, color: '#fff', marginBottom: 4 }}>{selected.name}</div>
              <div style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 4 }}>{selected.branch} · {selected.year} Year</div>
              <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                <i className="bi bi-geo-alt-fill" /> {selected.location}
              </div>
              <span style={{
                padding: '4px 14px', borderRadius: 999, fontSize: 11, fontWeight: 600,
                background: selected.open ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.1)',
                border: `1px solid ${selected.open ? 'rgba(34,197,94,0.35)' : 'rgba(239,68,68,0.35)'}`,
                color: selected.open ? 'var(--success)' : 'var(--danger)',
                display: 'inline-flex', alignItems: 'center', gap: 6
              }}>
                <i className="bi bi-circle-fill" style={{ fontSize: 8 }} /> {selected.open ? 'Open to Connect' : 'Not Available'}
              </span>
            </div>
            {/* Bio */}
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>About</div>
              <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.65 }}>{selected.bio}</p>
            </div>
            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
              {[['CGPA', String(selected.cgpa), 'var(--primary)'], ['Connections', String(selected.connections), 'var(--success)'], ['Year', selected.year, 'var(--warning)']].map(([l, v, c]) => (
                <div key={l} style={{ padding: '12px', borderRadius: 10, background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)', textAlign: 'center' }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color: c as string }}>{v}</div>
                  <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 2 }}>{l}</div>
                </div>
              ))}
            </div>
            {/* Skills */}
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>Skills</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                {selected.skills.map(sk => (
                  <span key={sk} style={{ padding: '5px 12px', borderRadius: 8, fontSize: 12, border: '1px solid var(--border-hover)', color: 'var(--text2)' }}>{sk}</span>
                ))}
              </div>
            </div>
            {/* Projects (simulated) */}
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>Projects</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[selected.skills[0] + ' Project', 'Final Year Project', 'Hackathon Winner 2025'].map((p, i) => (
                  <div key={i} style={{ padding: '10px 14px', borderRadius: 10, background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)' }}>
                    <div style={{ fontWeight: 600, fontSize: 13, color: '#fff' }}>{p}</div>
                    <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 3 }}>Open source · {selected.branch}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Achievements */}
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>Achievements</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {[
                  { icon: 'bi-trophy-fill', text: 'Hackathon Finalist' },
                  { icon: 'bi-star-fill', text: '5-star Coder' },
                  { icon: 'bi-journal-check', text: 'NPTEL Certified' }
                ].map((a, idx) => (
                  <span key={idx} style={{ padding: '5px 12px', borderRadius: 8, fontSize: 12, background: 'rgba(79,110,247,0.08)', border: '1px solid rgba(79,110,247,0.2)', color: 'var(--text2)', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <i className={`bi ${a.icon} text-primary`} /> {a.text}
                  </span>
                ))}
              </div>
            </div>
            {/* Actions */}
            <div style={{ display: 'flex', gap: 10 }}>
              <button className={`btn flex-1 ${connected.has(selected.id) ? 'btn-outline' : 'btn-primary'}`}
                style={{ flex: 1, justifyContent: 'center', opacity: selected.open ? 1 : 0.45 }}
                disabled={!selected.open}
                onClick={() => { if (selected.open) { setConnected(prev => { const n = new Set(prev); n.has(selected.id) ? n.delete(selected.id) : n.add(selected.id); return n; }); } }}>
                {connected.has(selected.id) ? <><i className="bi bi-person-check-fill" /> Connected</> : 'Connect'}
              </button>
              <button className="btn btn-outline" style={{ flex: 1, justifyContent: 'center' }}>Message</button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
