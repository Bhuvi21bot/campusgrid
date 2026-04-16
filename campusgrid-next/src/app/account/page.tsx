'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Layout from '@/components/Layout';
import { ACHIEVEMENTS } from '@/lib/data';

interface User {
  name: string;
  branch: string;
  semester: string;
  email: string;
  universityId: string;
}

export default function AccountPage() {
  const router = useRouter();
  const [activeList, setActiveList] = useState<'main' | 'personal' | 'achievements' | 'settings'>('main');
  const [isEditing, setIsEditing] = useState(false);
  
  const [user, setUser] = useState<User>({
    name: 'Rahul Kumar',
    branch: 'Computer Science (CSE)',
    semester: 'Semester 5',
    email: 'rahul.kumar@campusgrid.edu',
    universityId: 'UG2021CSE045'
  });

  const [tempUser, setTempUser] = useState<User>(user);

  const handleSignOut = () => {
    // In a real app, clear session/token here
    router.push('/');
  };

  const handleSave = () => {
    setUser(tempUser);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempUser(user);
    setIsEditing(false);
  };

  const renderContent = () => {
    switch (activeList) {
      case 'personal':
        return (
          <div className="fade-in">
            <button className="btn btn-ghost mb-6" onClick={() => { setActiveList('main'); setIsEditing(false); }}>
              <i className="bi bi-arrow-left mr-2" /> Back to Account
            </button>
            <div className="card" style={{ padding: 32 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <h2 style={{ fontSize: 24, fontWeight: 900 }}>Personal Details</h2>
                {!isEditing && (
                  <button className="btn btn-outline btn-sm" onClick={() => setIsEditing(true)}>
                    <i className="bi bi-pencil-square mr-2" /> Edit
                  </button>
                )}
              </div>
              
              {isEditing ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <label style={{ fontSize: 13, color: 'var(--text3)', fontWeight: 600 }}>Full Name</label>
                    <input className="input" value={tempUser.name} onChange={e => setTempUser({...tempUser, name: e.target.value})} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <label style={{ fontSize: 13, color: 'var(--text3)', fontWeight: 600 }}>Branch</label>
                    <input className="input" value={tempUser.branch} onChange={e => setTempUser({...tempUser, branch: e.target.value})} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <label style={{ fontSize: 13, color: 'var(--text3)', fontWeight: 600 }}>Semester</label>
                    <input className="input" value={tempUser.semester} onChange={e => setTempUser({...tempUser, semester: e.target.value})} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <label style={{ fontSize: 13, color: 'var(--text3)', fontWeight: 600 }}>Email</label>
                    <input className="input" value={tempUser.email} onChange={e => setTempUser({...tempUser, email: e.target.value})} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <label style={{ fontSize: 13, color: 'var(--text3)', fontWeight: 600 }}>University ID</label>
                    <input className="input" value={tempUser.universityId} onChange={e => setTempUser({...tempUser, universityId: e.target.value})} />
                  </div>
                  <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
                    <button className="btn btn-primary" onClick={handleSave}>Save Changes</button>
                    <button className="btn btn-outline" onClick={handleCancel}>Cancel</button>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: 12 }}>
                    <span style={{ color: 'var(--text3)', fontWeight: 600 }}>Full Name</span>
                    <span style={{ fontWeight: 700 }}>{user.name}</span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: 12 }}>
                    <span style={{ color: 'var(--text3)', fontWeight: 600 }}>Branch</span>
                    <span style={{ fontWeight: 700 }}>{user.branch}</span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: 12 }}>
                    <span style={{ color: 'var(--text3)', fontWeight: 600 }}>Semester</span>
                    <span style={{ fontWeight: 700 }}>{user.semester}</span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: 12 }}>
                    <span style={{ color: 'var(--text3)', fontWeight: 600 }}>Email</span>
                    <span style={{ fontWeight: 700 }}>{user.email}</span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: 12 }}>
                    <span style={{ color: 'var(--text3)', fontWeight: 600 }}>University ID</span>
                    <span style={{ fontWeight: 700 }}>{user.universityId}</span>
                  </div>
                  <button className="btn btn-primary mt-8" onClick={() => setIsEditing(true)}>Edit Profile</button>
                </div>
              )}
            </div>
          </div>
        );
      case 'achievements':
        return (
          <div className="fade-in">
            <button className="btn btn-ghost mb-6" onClick={() => setActiveList('main')}>
              <i className="bi bi-arrow-left mr-2" /> Back to Account
            </button>
            <div className="card" style={{ padding: 32 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <h2 style={{ fontSize: 24, fontWeight: 900 }}>Achievements</h2>
                <span className="badge badge-primary">{ACHIEVEMENTS.length} Total</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {ACHIEVEMENTS.map(a => (
                  <div key={a.id} className="card" style={{ padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 20, background: 'var(--bg2)' }}>
                    <div style={{ width: 48, height: 48, borderRadius: 14, background: 'var(--primary-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, color: 'var(--primary)' }}>
                      <i className={`bi ${a.icon}`} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 800, fontSize: 16 }}>{a.title}</div>
                      <div style={{ fontSize: 13, color: 'var(--text3)', fontWeight: 600 }}>{a.org} • {a.date}</div>
                    </div>
                    <a href={a.certificate} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm" style={{ borderRadius: 10 }}>
                      <i className="bi bi-file-earmark-pdf-fill mr-2" /> Certificate
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case 'settings':
        return (
          <div className="fade-in">
            <button className="btn btn-ghost mb-6" onClick={() => setActiveList('main')}>
              <i className="bi bi-arrow-left mr-2" /> Back to Account
            </button>
            <div className="card" style={{ padding: 32 }}>
              <h2 style={{ fontSize: 24, fontWeight: 900, marginBottom: 24 }}>Account Settings</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 700 }}>Push Notifications</div>
                    <div style={{ fontSize: 13, color: 'var(--text3)' }}>Get notified about new opportunities and club events</div>
                  </div>
                  <input type="checkbox" defaultChecked style={{ width: 20, height: 20, accentColor: 'var(--primary)' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 700 }}>Public Profile</div>
                    <div style={{ fontSize: 13, color: 'var(--text3)' }}>Make your profile visible to recruiters and mentors</div>
                  </div>
                  <input type="checkbox" defaultChecked style={{ width: 20, height: 20, accentColor: 'var(--primary)' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 700 }}>Dark Mode</div>
                    <div style={{ fontSize: 13, color: 'var(--text3)' }}>Toggle between light and dark theme</div>
                  </div>
                  <button className="btn btn-outline btn-sm">Toggle</button>
                </div>
                <div style={{ marginTop: 20, borderTop: '1px solid var(--border)', paddingTop: 20 }}>
                  <button className="btn" style={{ color: 'var(--error)', background: 'transparent', border: '1px solid var(--error-subtle)' }}>Delete Account</button>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="fade-in">
            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{ padding: '40px 32px', background: 'linear-gradient(135deg, var(--primary), var(--accent))', color: '#fff', textAlign: 'center' }}>
                <div style={{ width: 100, height: 100, borderRadius: 36, background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, fontWeight: 900, margin: '0 auto 20px', border: '2px solid rgba(255,255,255,0.3)', boxShadow: '0 20px 40px rgba(0,0,0,0.2)' }}>RK</div>
                <h1 style={{ fontSize: 28, fontWeight: 900, marginBottom: 4 }}>Rahul Kumar</h1>
                <p style={{ opacity: 0.9, fontWeight: 600 }}>rahul.kumar@campusgrid.edu</p>
              </div>
              <div style={{ padding: 16 }}>
                {[
                  { id: 'personal', label: 'Personal Details', icon: 'bi-person-lines-fill', color: '#4f6ef7' },
                  { id: 'achievements', label: 'Achievements', icon: 'bi-award', color: '#f59e0b' },
                  { id: 'settings', label: 'Settings', icon: 'bi-gear', color: '#6366f1' },
                ].map((item) => (
                  <button key={item.id} onClick={() => setActiveList(item.id as any)}
                    className="hover-row"
                    style={{
                      width: '100%', display: 'flex', alignItems: 'center', gap: 16, padding: '20px 24px', borderRadius: 16, border: 'none', background: 'transparent', cursor: 'pointer', transition: 'all 0.2s', textAlign: 'left'
                    }}>
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: item.color + '15', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, color: item.color }}>
                      <i className={`bi ${item.icon}`} />
                    </div>
                    <div style={{ flex: 1, fontWeight: 700, fontSize: 16 }}>{item.label}</div>
                    <i className="bi bi-chevron-right text-muted" />
                  </button>
                ))}
                <div style={{ height: 1, background: 'var(--border)', margin: '8px 24px' }} />
                <button onClick={handleSignOut}
                  className="hover-row"
                  style={{
                    width: '100%', display: 'flex', alignItems: 'center', gap: 16, padding: '20px 24px', borderRadius: 16, border: 'none', background: 'transparent', cursor: 'pointer', transition: 'all 0.2s', textAlign: 'left'
                  }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--error-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, color: 'var(--error)' }}>
                    <i className="bi bi-box-arrow-right" />
                  </div>
                  <div style={{ flex: 1, fontWeight: 700, fontSize: 16, color: 'var(--error)' }}>Sign out</div>
                  <i className="bi bi-chevron-right text-muted" />
                </button>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <Layout>
      <div className="py-20">
        <div className="container" style={{ maxWidth: 640 }}>
          {renderContent()}
        </div>
      </div>
    </Layout>
  );
}
