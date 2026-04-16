'use client';
import { useState } from 'react';
import Link from 'next/link';
import Layout from '@/components/Layout';
import { SUBJECTS, GRADE_CLR, CLUBS, LEADERBOARD_DATA } from '@/lib/data';

const ACTIVITY_FEED = [
  { icon: 'bi-people-fill', type: 'Mentor', text: 'Sneha Gupta accepted your request', time: '2h ago', color: '#2d8a2d' },
  { icon: 'bi-rocket-takeoff-fill', type: 'Opportunity', text: 'Google Internship — 3 days left!', time: '4h ago', color: '#cc8400' },
  { icon: 'bi-mortarboard-fill', type: 'Club', text: 'TechNova hackathon is open', time: '6h ago', color: '#5cb35c' },
  { icon: 'bi-bar-chart-fill', type: 'Academic', text: 'Sem 5 results are out', time: '1d ago', color: '#cf3a3a' },
];

const MY_CLUBS = CLUBS.slice(0, 3);
const sgpa = (SUBJECTS.reduce((a, s) => a + s.credits * s.gp, 0) / SUBJECTS.reduce((a, s) => a + s.credits, 0)).toFixed(2);

export default function DashboardPage() {
  const [tab, setTab] = useState<'overview' | 'grades' | 'leaderboard' | 'revaluation'>('overview');
  const [lbFilter, setLbFilter] = useState<'college' | 'branch' | 'class'>('college');

  const filteredLb = [...LEADERBOARD_DATA].sort((a, b) => {
    if (lbFilter === 'college') return a.rankCollege - b.rankCollege;
    if (lbFilter === 'branch') return (a.rankBranch || 99) - (b.rankBranch || 99);
    return (a.rankClass || 99) - (b.rankClass || 99);
  }).slice(0, 5);

  return (
    <Layout>
      {/* Premium Header */}
      <div>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'stretch' }}>
            <div style={{ width: 280, flexShrink: 0, padding: '48px 32px', borderRight: 'none' }}>
              <div style={{ textAlign: 'center', marginBottom: 32 }}>
                <div style={{ width: 90, height: 90, borderRadius: 32, background: 'linear-gradient(135deg, var(--primary), var(--accent))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, fontWeight: 900, color: '#fff', margin: '0 auto 20px', boxShadow: '0 20px 40px var(--primary-glow)' }}>RK</div>
                <div style={{ fontWeight: 800, fontSize: 20 }}>Rahul Kumar</div>
                <div style={{ fontSize: 13, color: 'var(--primary)', fontWeight: 700, marginTop: 6, letterSpacing: '0.05em', textTransform: 'uppercase' }}>CSE Student</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {[
                  ['overview', 'Overview', <i className="bi bi-grid-1x2-fill" />],
                  ['revaluation', 'Revaluation', <i className="bi bi-file-earmark-text-fill" />],
                  ['grades', 'Grades', <i className="bi bi-book-half" />],
                  ['leaderboard', 'Leaderboard', <i className="bi bi-trophy-fill" />]
                ].map(([key, label, icon]) => (
                  <button key={key as string} onClick={() => setTab(key as any)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 14, padding: '14px 20px', borderRadius: 16, fontSize: 15, fontWeight: 600, cursor: 'pointer', border: 'none', fontFamily: 'inherit', width: '100%', textAlign: 'left', transition: 'all 0.2s',
                      background: tab === key ? 'var(--primary)' : 'transparent',
                      color: tab === key ? '#fff' : 'var(--text2)',
                      boxShadow: tab === key ? '0 10px 20px var(--primary-glow)' : 'none',
                    }}>
                    <span style={{ fontSize: 18 }}>{icon}</span> {label}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ flex: 1, padding: '48px 56px', display: 'flex', alignItems: 'center' }}>
              <div className="card" style={{
                flex: 1,
                padding: '40px 48px',
                background: 'linear-gradient(135deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.0) 100%)',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                boxShadow: '0 40px 80px rgba(0,0,0,0.5)'
              }}>
                <div>
                  <div style={{ fontSize: 14, color: 'var(--primary)', fontWeight: 600, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <i className="bi bi-stars" /> Semester 5 • Batch of 2026
                  </div>
                  <h1 style={{ fontSize: '3.2rem', fontWeight: 900, marginBottom: 16, lineHeight: 1.1 }}>
                    Welcome back, <br /><span style={{ color: 'var(--primary)', textShadow: '0 0 30px var(--primary-glow)' }}>Messi!</span> 👋
                  </h1>
                  <p style={{ fontSize: 16, color: 'var(--text2)', maxWidth: 480, lineHeight: 1.6 }}>
                    You're currently ranked <span style={{ color: 'var(--text)', fontWeight: 700 }}>#12</span> in your branch. You need 55 more LeetCode points to reach the top 10!
                  </p>
                </div>
                <div style={{ fontSize: 100, filter: 'drop-shadow(0 20px 40px var(--primary-glow))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', opacity: 0.6 }}>
                  <i className="bi bi-stars" style={{ animation: 'float 6s ease-in-out infinite' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="py-16">
        <div className="container">
          {tab === 'overview' && (
            <div style={{ display: 'grid', gap: 32, gridTemplateColumns: '1fr 360px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
                {/* Coding Stats */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                  <div className="card" style={{ padding: 28, position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: 0, right: 0, width: 100, height: 100, background: 'radial-gradient(circle, #f9731615 0%, transparent 70%)' }} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                      <div style={{ fontWeight: 800, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#f97316' }}>LeetCode</div>
                      <i className="bi bi-code-slash" style={{ fontSize: 20, color: '#f97316' }} />
                    </div>
                    <div style={{ fontSize: 36, fontWeight: 900, marginBottom: 4 }}>2,150</div>
                    <div style={{ fontSize: 13, color: 'var(--text2)', fontWeight: 600 }}>Knight • Top 3.2% global</div>
                    <div style={{ marginTop: 20, height: 6, background: 'rgba(0,0,0,0.05)', borderRadius: 3 }}>
                      <div style={{ width: '85%', height: '100%', background: '#f97316', borderRadius: 3, boxShadow: '0 0 10px #f9731644' }} />
                    </div>
                  </div>
                  <div className="card" style={{ padding: 28, position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: 0, right: 0, width: 100, height: 100, background: 'radial-gradient(circle, #2d8a2d15 0%, transparent 70%)' }} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                      <div style={{ fontWeight: 800, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--primary)' }}>CodeChef</div>
                      <i className="bi bi-award" style={{ fontSize: 20, color: 'var(--primary)' }} />
                    </div>
                    <div style={{ fontSize: 36, fontWeight: 900, marginBottom: 4 }}>4★</div>
                    <div style={{ fontSize: 13, color: 'var(--text2)', fontWeight: 600 }}>1950 Rating • Division 1</div>
                    <div style={{ marginTop: 20, height: 6, background: 'rgba(0,0,0,0.05)', borderRadius: 3 }}>
                      <div style={{ width: '72%', height: '100%', background: 'var(--primary)', borderRadius: 3, boxShadow: '0 0 10px var(--primary-glow)' }} />
                    </div>
                  </div>
                </div>

                <div className="card" style={{ padding: 32 }}>
                  <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 24, display: 'flex', alignItems: 'center', gap: 10 }}>
                    <i className="bi bi-lightning-charge-fill text-primary" /> Recent Activity
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {ACTIVITY_FEED.map((f, i) => (
                      <div key={i} className="hover-row" style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '16px 20px', borderRadius: 16, transition: 'all 0.2s', cursor: 'pointer' }}>
                        <div style={{ width: 44, height: 44, borderRadius: 14, background: f.color + '15', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, color: f.color }}>
                          <i className={`bi ${f.icon}`} />
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 15, fontWeight: 700 }}>{f.text}</div>
                          <div style={{ fontSize: 12, color: 'var(--text3)', marginTop: 2, fontWeight: 600 }}>{f.type} • {f.time}</div>
                        </div>
                        <i className="bi bi-chevron-right text-muted" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
                <div className="card" style={{ padding: 32, textAlign: 'center', background: 'linear-gradient(135deg, var(--primary), var(--accent))', color: '#fff', border: 'none' }}>
                  <div style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', opacity: 0.8, marginBottom: 8, letterSpacing: '0.05em' }}>Academic Standing</div>
                  <div style={{ fontSize: 64, fontWeight: 900, lineHeight: 1, marginBottom: 8 }}>8.9</div>
                  <div style={{ fontSize: 14, fontWeight: 600, opacity: 0.9 }}>Cumulative GPA</div>
                  <div style={{ marginTop: 24, height: 1, background: 'rgba(255,255,255,0.2)' }} />
                  <div style={{ marginTop: 20, display: 'flex', justifyContent: 'space-around' }}>
                    <div>
                      <div style={{ fontSize: 18, fontWeight: 800 }}>{sgpa}</div>
                      <div style={{ fontSize: 11, opacity: 0.8, fontWeight: 700 }}>SGPA</div>
                    </div>
                    <div>
                      <div style={{ fontSize: 18, fontWeight: 800 }}>92%</div>
                      <div style={{ fontSize: 11, opacity: 0.8, fontWeight: 700 }}>ATTENDANCE</div>
                    </div>
                  </div>
                </div>

                <div>
                  <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
                    <i className="bi bi-bank2 text-primary" /> Active Clubs
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {MY_CLUBS.map(c => (
                      <div key={c.id} className="card" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 16 }}>
                        <div style={{ fontSize: 24, color: 'var(--primary)' }}>
                          <i className={`bi ${c.icon}`} />
                        </div>
                        <div>
                          <div style={{ fontWeight: 800, fontSize: 15 }}>{c.name}</div>
                          <div style={{ fontSize: 12, color: 'var(--text3)', fontWeight: 600 }}>{c.category}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === 'grades' && (
            <div className="card" style={{ padding: 40, maxWidth: 900, margin: '0 auto' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
                <h2 style={{ fontSize: 24, fontWeight: 900 }}>Academic Performance</h2>
                <span className="badge badge-primary">Semester 5 • Final</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
                {SUBJECTS.map(s => (
                  <div key={s.code}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 12 }}>
                      <div>
                        <div style={{ fontSize: 16, fontWeight: 800 }}>{s.name}</div>
                        <div style={{ fontSize: 13, color: 'var(--text3)', fontWeight: 600 }}>{s.code} • {s.credits} Credits</div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: 20, fontWeight: 900, color: GRADE_CLR[s.grade] }}>{s.grade}</div>
                        <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 700 }}>GRADE</div>
                      </div>
                    </div>
                    <div className="progress" style={{ height: 10, background: 'var(--bg2)' }}>
                      <div className="progress-fill" style={{ width: `${s.att}%`, background: GRADE_CLR[s.grade], boxShadow: `0 0 10px ${GRADE_CLR[s.grade]}44` }} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
                      <span style={{ fontSize: 12, color: 'var(--text2)', fontWeight: 600 }}>Attendance</span>
                      <span style={{ fontSize: 12, color: 'var(--text)', fontWeight: 800 }}>{s.att}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'leaderboard' && (
            <div className="card" style={{ padding: 40 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40 }}>
                <div>
                  <h2 style={{ fontSize: 28, fontWeight: 900, marginBottom: 8 }}>Coding Leaderboard</h2>
                  <p style={{ fontSize: 15, color: 'var(--text2)' }}>Aggregated rankings from LeetCode & CodeChef profiles.</p>
                </div>
                <div style={{ display: 'flex', background: 'var(--bg2)', padding: 5, borderRadius: 16, border: '1px solid var(--border)' }}>
                  {['college', 'branch', 'class'].map(f => (
                    <button key={f} onClick={() => setLbFilter(f as any)}
                      style={{
                        padding: '10px 24px', borderRadius: 12, fontSize: 14, fontWeight: 700, border: 'none', cursor: 'pointer', transition: 'all 0.2s', textTransform: 'capitalize',
                        background: lbFilter === f ? '#fff' : 'transparent',
                        color: lbFilter === f ? 'var(--primary)' : 'var(--text2)',
                        boxShadow: lbFilter === f ? '0 4px 12px rgba(0,0,0,0.08)' : 'none'
                      }}>
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {filteredLb.map((u, i) => (
                  <div key={u.id} style={{ display: 'flex', alignItems: 'center', gap: 24, padding: 24, borderRadius: 24, background: u.id === '1' ? 'var(--primary-subtle)' : 'var(--card)', border: u.id === '1' ? '2px solid var(--primary)' : '1px solid var(--border)', transition: 'transform 0.2s' }}>
                    <div style={{ width: 44, fontSize: 22, fontWeight: 900, color: i < 3 ? 'var(--primary)' : 'var(--text3)', textAlign: 'center' }}>
                      {i === 0 ? <i className="bi bi-trophy-fill" /> : i === 1 ? <i className="bi bi-award-fill" /> : i === 2 ? <i className="bi bi-award" /> : i + 1}
                    </div>
                    <div style={{ width: 56, height: 56, borderRadius: 18, background: 'linear-gradient(135deg, var(--bg2), #fff)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, fontWeight: 900, color: 'var(--primary)' }}>
                      {u.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 800, fontSize: 18, display: 'flex', alignItems: 'center', gap: 10 }}>
                        {u.name} {u.id === '1' && <span className="badge badge-primary" style={{ fontSize: 10 }}>YOU</span>}
                      </div>
                      <div style={{ fontSize: 13, color: 'var(--text3)', fontWeight: 600, marginTop: 4 }}>{u.branch} • Semester 5</div>
                    </div>
                    <div style={{ textAlign: 'right', display: 'flex', gap: 48 }}>
                      <div>
                        <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>LeetCode</div>
                        <div style={{ fontWeight: 900, fontSize: 20, color: '#f97316' }}>{u.lcRating.toLocaleString()}</div>
                      </div>
                      <div>
                        <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>CodeChef</div>
                        <div style={{ fontWeight: 900, fontSize: 20, color: '#2d8a2d' }}>{u.ccRating}★</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 40, textAlign: 'center' }}>
                <button className="btn btn-outline btn-lg" style={{ borderRadius: 16 }}>
                  View Full Rankings <i className="bi bi-arrow-right ml-2" />
                </button>
              </div>
            </div>
          )}

          {tab === 'revaluation' && (
            <div className="card" style={{ padding: 40, maxWidth: 900, margin: '0 auto' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
                <h2 style={{ fontSize: 24, fontWeight: 900 }}>Exam Revaluation</h2>
                <div style={{ display: 'flex', gap: 12 }}>
                  <button className="btn btn-outline btn-sm">History</button>
                  <button className="btn btn-primary btn-sm">New Request</button>
                </div>
              </div>

              <div style={{ background: 'var(--primary-subtle)', border: '1px solid var(--primary)', padding: 24, borderRadius: 16, marginBottom: 32 }}>
                <div style={{ fontWeight: 800, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--primary)', marginBottom: 8 }}>Announcement</div>
                <div style={{ fontSize: 15, fontWeight: 600 }}>Re-evaluation for Semester 5 is now open until March 25, 2025.</div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 32 }}>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 20 }}>Select Subjects</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {SUBJECTS.map(s => (
                      <div key={s.code} className="card" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                          <input type="checkbox" style={{ width: 18, height: 18, accentColor: 'var(--primary)' }} />
                          <div>
                            <div style={{ fontWeight: 700 }}>{s.name}</div>
                            <div style={{ fontSize: 12, color: 'var(--text3)' }}>{s.code} • Current Grade: {s.grade}</div>
                          </div>
                        </div>
                        <div style={{ fontWeight: 800, color: 'var(--primary)' }}>₹500</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="card" style={{ padding: 24, height: 'fit-content' }}>
                  <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 16 }}>Summary</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: 14 }}>
                    <span style={{ color: 'var(--text2)' }}>Subjects selected</span>
                    <span style={{ fontWeight: 700 }}>0</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24, fontSize: 14 }}>
                    <span style={{ color: 'var(--text2)' }}>Total Fees</span>
                    <span style={{ fontWeight: 800, fontSize: 18, color: 'var(--primary)' }}>₹0</span>
                  </div>
                  <button className="btn btn-primary w-full" disabled style={{ width: '100%' }}>Proceed to Pay</button>
                  <div style={{ marginTop: 20, textAlign: 'center' }}>
                    <Link href="/revaluation" style={{ fontSize: 12, color: 'var(--text3)', textDecoration: 'underline' }}>View dedicated revaluation portal</Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
