'use client';
import { useState, useMemo } from 'react';
import Layout from '@/components/Layout';
import { IC } from '@/components/Icons';
import { OPPORTUNITIES } from '@/lib/data';

const EXTRA_OPPS = [
  { id: '9', title: 'Research Intern – AI Lab', org: 'IIT Bombay', type: 'Internship', deadline: 'May 1', stipend: '₹25k/mo', tags: ['Research', 'ML', 'Publish'], featured: false, color: '#6366f1', icon: 'bi-microscope' },
  { id: '10', title: 'DevSprint Hackathon', org: 'Devfolio', type: 'Hackathon', deadline: 'Apr 20', stipend: '₹50k prize', tags: ['Open Source', 'React'], featured: false, color: '#f59e0b', icon: 'bi-lightning-fill' },
  { id: '11', title: 'PM Fellowship', org: 'GrowthSchool', type: 'Workshop', deadline: 'Apr 18', stipend: null, tags: ['Product', 'Strategy'], featured: true, color: '#ec4899', icon: 'bi-phone-fill' },
  { id: '12', title: 'GATE Scholarship 2026', org: 'MHRD', type: 'Scholarship', deadline: 'May 10', stipend: '₹12,400/mo', tags: ['All Branches', 'GATE'], featured: true, color: '#22c55e', icon: 'bi-mortarboard-fill' },
  { id: '13', title: 'Android Dev Intern', org: 'InMobi', type: 'Internship', deadline: 'Apr 28', stipend: '₹35k/mo', tags: ['Android', 'Kotlin', 'Mobile'], featured: false, color: '#14b8a6', icon: 'bi-briefcase-fill' },
  { id: '14', title: 'National Science Olympiad', org: 'IASC', type: 'Competition', deadline: 'Apr 3', stipend: '₹20k prize', tags: ['Science', 'Research'], featured: false, color: '#f43f5e', icon: 'bi-trophy-fill' },
];
const ALL_OPPS = [...OPPORTUNITIES, ...EXTRA_OPPS];
const TYPES = ['All', 'Internship', 'Hackathon', 'Workshop', 'Competition', 'Scholarship'] as const;
type OppType = typeof TYPES[number];

const TYPE_META: Record<string, { icon: React.ReactNode, color: string }> = {
  Internship: { icon: <IC.Briefcase />, color: '#4f6ef7' },
  Hackathon: { icon: <IC.Zap />, color: '#f59e0b' },
  Workshop: { icon: <IC.Book />, color: '#8b5cf6' },
  Competition: { icon: <IC.Trophy />, color: '#ec4899' },
  Scholarship: { icon: <IC.Grad />, color: '#22c55e' },
};

export default function OpportunitiesPage() {
  const [type, setType] = useState<OppType>('All');
  const [q, setQ] = useState('');
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [applied, setApplied] = useState<Set<string>>(new Set());
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = useMemo(() =>
    ALL_OPPS.filter(o =>
      (type === 'All' || o.type === type) &&
      (!q || o.title.toLowerCase().includes(q.toLowerCase()) || o.org.toLowerCase().includes(q.toLowerCase()) || o.tags.some(t => t.toLowerCase().includes(q.toLowerCase())))
    ), [type, q]);

  const selected = selectedId ? ALL_OPPS.find(o => o.id === selectedId) : null;
  const featured = ALL_OPPS.filter(o => o.featured);

  return (
    <Layout>
      {/* Header */}
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', padding: '32px 0', background: 'rgba(13,14,26,0.5)', backdropFilter: 'blur(12px)' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div className="section-label">Career & Events</div>
              <h1 className="section-title" style={{ marginBottom: 6 }}>Opportunity Feed</h1>
              <p className="section-sub">Live hackathons, internships, workshops, competitions and scholarships.</p>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <span style={{ padding: '6px 14px', borderRadius: 999, fontSize: 12, fontWeight: 600, background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.4)', color: 'var(--warning)', display: 'flex', alignItems: 'center', gap: 6 }}>
                <i className="bi bi-star-fill" /> {featured.length} featured
              </span>
              <span style={{ padding: '6px 14px', borderRadius: 999, fontSize: 12, fontWeight: 600, background: 'var(--primary-subtle)', border: '1px solid var(--primary)', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: 6 }}>
                <i className="bi bi-sparkles" /> {ALL_OPPS.length} live
              </span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ minHeight: 'calc(100vh - 200px)', paddingTop: 32, paddingBottom: 48 }}>
        <div className="container">
          {/* Featured row */}
          {type === 'All' && (
            <div style={{ marginBottom: 36 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#fff', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>⭐ Featured Opportunities</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 14 }}>
                {featured.slice(0, 3).map(o => (
                  <div key={o.id} className="card" style={{ padding: 20, borderTop: `2px solid ${o.color}`, background: `linear-gradient(135deg,${o.color}0d,rgba(255,255,255,0.02))`, cursor: 'pointer' }}
                    onClick={() => setSelectedId(o.id)}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                      <span style={{ fontSize: 24, color: o.color }}>
                        <i className={`bi ${o.icon}`} />
                      </span>
                      <span style={{ padding: '2px 8px', borderRadius: 999, fontSize: 10, fontWeight: 600, background: `${o.color}22`, border: `1px solid ${o.color}55`, color: o.color }}>{o.type}</span>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: 14, color: '#fff', marginBottom: 3 }}>{o.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 10 }}>{o.org}</div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 11, color: 'var(--text3)', display: 'flex', alignItems: 'center', gap: 4 }}><IC.Clock /> {o.deadline}</span>
                      {o.stipend && <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--success)' }}>{o.stipend}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Search + Type filters */}
          <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 16px', borderRadius: 10, border: '1px solid var(--border-hover)', background: 'rgba(255,255,255,0.04)', flex: 1, minWidth: 240 }}>
              <IC.Search />
              <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search by title, company or tag…" style={{ background: 'none', border: 'none', outline: 'none', color: 'var(--text)', fontSize: 14, width: '100%' }} />
            </div>
            <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
              {TYPES.map(t => (
                <button key={t} className={`filter-pill${type === t ? ' active' : ''}`} onClick={() => setType(t)} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  {t !== 'All' && <span style={{ opacity: 0.7 }}>{TYPE_META[t]?.icon}</span>}
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: 16, color: 'var(--text2)', fontSize: 13 }}>{filtered.length} result{filtered.length !== 1 ? 's' : ''}</div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 16 }}>
            {filtered.map(o => (
              <div key={o.id} className="card" style={{ padding: 22, position: 'relative', borderTop: `2px solid ${o.color}66`, transition: 'all 0.2s', cursor: 'pointer' }}
                onMouseEnter={e => { const d = e.currentTarget as HTMLDivElement; d.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={e => { const d = e.currentTarget as HTMLDivElement; d.style.transform = ''; }}
                onClick={() => setSelectedId(o.id)}>
                {o.featured && (
                  <span style={{ position: 'absolute', top: 14, right: 14, padding: '2px 8px', borderRadius: 999, fontSize: 9, fontWeight: 700, background: 'rgba(245,158,11,0.2)', border: '1px solid rgba(245,158,11,0.4)', color: 'var(--warning)', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <i className="bi bi-star-fill" /> FEATURED
                  </span>
                )}
                <div style={{ fontSize: 26, marginBottom: 10, color: o.color }}>
                  <i className={`bi ${o.icon}`} />
                </div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 10px', borderRadius: 999, background: `${o.color}18`, border: `1px solid ${o.color}44`, color: o.color, fontSize: 11, fontWeight: 600, marginBottom: 10 }}>
                  {TYPE_META[o.type]?.icon} {o.type}
                </div>
                <div style={{ fontWeight: 700, fontSize: 15, color: '#fff', marginBottom: 4 }}>{o.title}</div>
                <div style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 12 }}>{o.org}</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 14 }}>
                  {o.tags.map(t => <span key={t} style={{ padding: '3px 9px', borderRadius: 6, fontSize: 11, border: '1px solid var(--border-hover)', color: 'var(--text2)' }}>{t}</span>)}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                  <span style={{ fontSize: 12, color: 'var(--text2)', display: 'flex', alignItems: 'center', gap: 4 }}><IC.Clock /> Deadline: {o.deadline}</span>
                  {o.stipend && <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--success)' }}>{o.stipend}</span>}
                </div>
                <div style={{ display: 'flex', gap: 7 }} onClick={e => e.stopPropagation()}>
                  <button className={`btn btn-sm ${applied.has(o.id) ? 'btn-outline' : 'btn-primary'}`} style={{ flex: 1, justifyContent: 'center', gap: 8 }}
                    onClick={() => setApplied(prev => { const n = new Set(prev); n.has(o.id) ? n.delete(o.id) : n.add(o.id); return n; })}>
                    {applied.has(o.id) ? <><i className="bi bi-check-lg" /> Applied</> : 'Apply Now'}
                  </button>
                  <button className={`btn btn-sm ${saved.has(o.id) ? 'btn-primary' : 'btn-outline'}`} style={{ padding: '6px 12px' }}
                    onClick={() => setSaved(prev => { const n = new Set(prev); n.has(o.id) ? n.delete(o.id) : n.add(o.id); return n; })}>
                    <i className={`bi ${saved.has(o.id) ? 'bi-star-fill' : 'bi-star'}`} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Opportunity Detail slide-over */}
      {selected && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 300, display: 'flex', justifyContent: 'flex-end' }} onClick={() => setSelectedId(null)}>
          <div style={{ background: 'var(--bg2)', width: 460, height: '100%', borderLeft: '1px solid var(--border)', overflowY: 'auto', padding: 28, display: 'flex', flexDirection: 'column', gap: 20 }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontWeight: 700, fontSize: 16, color: '#fff' }}>Opportunity Details</div>
              <button className="btn btn-ghost btn-icon" onClick={() => setSelectedId(null)}><IC.X /></button>
            </div>
            <div style={{ padding: 24, borderRadius: 16, background: `linear-gradient(135deg,${selected.color}18,rgba(255,255,255,0.03))`, border: `1px solid ${selected.color}33` }}>
              <div style={{ fontSize: 44, marginBottom: 12, color: selected.color }}>
                <i className={`bi ${selected.icon}`} />
              </div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 10px', borderRadius: 999, background: `${selected.color}22`, border: `1px solid ${selected.color}55`, color: selected.color, fontSize: 11, fontWeight: 600, marginBottom: 12 }}>
                {TYPE_META[selected.type]?.icon} {selected.type}
              </div>
              <div style={{ fontWeight: 800, fontSize: 20, color: '#fff', marginBottom: 4 }}>{selected.title}</div>
              <div style={{ fontSize: 14, color: 'var(--text2)' }}>{selected.org}</div>
            </div>
            {/* Details */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {[['Deadline', selected.deadline, 'var(--danger)'], ['Stipend/Prize', selected.stipend || 'No stipend', 'var(--success)']].map(([l, v, c]) => (
                <div key={l as string} style={{ padding: '12px', borderRadius: 10, background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)' }}>
                  <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 4 }}>{l as string}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: c as string }}>{v as string}</div>
                </div>
              ))}
            </div>
            {/* Description */}
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>Description</div>
              <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.7 }}>
                This is an exciting opportunity from <strong style={{ color: '#fff' }}>{selected.org}</strong>. Apply before <strong style={{ color: 'var(--warning)' }}>{selected.deadline}</strong> to be considered.
                Ideal for students looking to gain real-world experience in {selected.tags.join(', ')}.
              </p>
            </div>
            {/* Eligibility */}
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>Eligibility</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                {['Open to all qualifying students', '2nd year and above preferred', 'Strong interest in ' + selected.tags[0], 'Good academic record (CGPA ≥ 7.5)'].map(e => (
                  <div key={e} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text2)' }}>
                    <span style={{ color: 'var(--success)' }}><IC.Check /></span> {e}
                  </div>
                ))}
              </div>
            </div>
            {/* Tags */}
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>Skills & Tags</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                {selected.tags.map(t => <span key={t} style={{ padding: '5px 12px', borderRadius: 8, fontSize: 12, border: '1px solid var(--border-hover)', color: 'var(--text2)' }}>{t}</span>)}
              </div>
            </div>
            {/* Actions */}
            <div style={{ display: 'flex', gap: 10, paddingTop: 8 }}>
              <button className={`btn ${applied.has(selected.id) ? 'btn-outline' : 'btn-primary'}`} style={{ flex: 1, justifyContent: 'center', gap: 8 }}
                onClick={() => setApplied(prev => { const n = new Set(prev); n.has(selected.id) ? n.delete(selected.id) : n.add(selected.id); return n; })}>
                {applied.has(selected.id) ? <><i className="bi bi-check-lg" /> Applied — Undo</> : 'Apply Now'}
              </button>
              <button className={`btn ${saved.has(selected.id) ? 'btn-primary' : 'btn-outline'}`} style={{ flex: 1, justifyContent: 'center', gap: 8 }}
                onClick={() => setSaved(prev => { const n = new Set(prev); n.has(selected.id) ? n.delete(selected.id) : n.add(selected.id); return n; })}>
                <i className={`bi ${saved.has(selected.id) ? 'bi-star-fill' : 'bi-star'}`} /> {saved.has(selected.id) ? 'Saved' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
