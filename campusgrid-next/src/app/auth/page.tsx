'use client';
import { useState } from 'react';
import Link from 'next/link';
import Layout from '@/components/Layout';
import { IC } from '@/components/Icons';

const COLLEGES = [
  'Vishwakarma Institute of Technology, Pune',
  'College of Engineering, Pune (COEP)',
  'MIT College of Engineering, Pune',
  'JSPM\'s Rajarshi Shahu College of Engineering',
  'Symbiosis Institute of Technology',
  'Other',
];
const BRANCHES = ['CSE', 'IT', 'ECE', 'EEE', 'MECH', 'CIVIL', 'DS', 'AI/ML', 'ENTC', 'Other'];
const YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year'];
const SECTIONS = ['A', 'B', 'C', 'D', 'E'];
const COURSES = ['B.Tech', 'B.E.', 'M.Tech', 'MCA', 'MBA', 'BCA', 'BSc'];

type Step = 'account' | 'college' | 'personal';

export default function AuthPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [step, setStep] = useState<Step>('account');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // Account fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // College fields
  const [college, setCollege] = useState('');
  const [branch, setBranch] = useState('');
  const [year, setYear] = useState('');
  const [section, setSection] = useState('');
  const [course, setCourse] = useState('');
  const [rollNo, setRollNo] = useState('');

  // Personal fields
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('');
  const [city, setCity] = useState('');
  const [bio, setBio] = useState('');

  const switchMode = (m: 'login' | 'register') => {
    setMode(m); setError(''); setStep('account');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');
      
      localStorage.setItem('token', data.token);
      setSuccess(true);
      setTimeout(() => { window.location.href = '/'; }, 1200);
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    }
    setLoading(false);
  };

  const handleRegisterStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) { setError('Please fill all fields.'); return; }
    if (password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    setError(''); setStep('college');
  };

  const handleRegisterStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!college || !branch || !year || !course) { setError('Please fill all required fields.'); return; }
    setError(''); setStep('personal');
  };

  const handleRegisterFinal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) { setError('Full name is required.'); return; }
    setError(''); setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, name, college, branch, year, rollNo }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Registration failed');

      localStorage.setItem('token', data.token);
      setSuccess(true);
      setTimeout(() => { window.location.href = '/'; }, 1200);
    } catch (err: any) {
      setError(err.message || 'Registration failed');
    }
    setLoading(false);
  };

  // Step indicator for register mode
  const steps = [
    { id: 'account', label: 'Account', num: 1 },
    { id: 'college', label: 'College', num: 2 },
    { id: 'personal', label: 'Personal', num: 3 },
  ];
  const currentStepIdx = steps.findIndex(s => s.id === step);

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '11px 14px', borderRadius: 10,
    background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)',
    color: '#fff', fontFamily: 'inherit', fontSize: 14, outline: 'none',
    transition: 'border-color 0.2s',
  };
  const labelStyle: React.CSSProperties = {
    display: 'block', fontSize: 12, fontWeight: 600, marginBottom: 6,
    color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: '0.05em',
  };
  const fieldStyle: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 6 };

  return (
    <Layout>
      <div style={{ minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
        <div style={{ width: '100%', maxWidth: mode === 'register' && step !== 'account' ? 560 : 460 }}>

          {/* Card */}
          <div className="fade-in" style={{
            background: 'rgba(13,14,26,0.8)',
            backdropFilter: 'blur(24px)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 20,
            padding: '36px 36px',
            boxShadow: '0 32px 80px rgba(0,0,0,0.5)',
          }}>
            {/* Logo */}
            <div style={{ textAlign: 'center', marginBottom: 24 }}>
              <div style={{ width: 56, height: 56, borderRadius: 16, background: 'rgba(79,110,247,0.15)', border: '1px solid rgba(79,110,247,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                <IC.Grid />
              </div>
              <h1 style={{ fontFamily: 'Poppins', fontSize: 22, fontWeight: 800, color: '#fff', marginBottom: 5 }}>
                {mode === 'login' ? <><i className="bi bi-hand-wave text-warning" /> Welcome back</> : 'Create your account'}
              </h1>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14 }}>
                {mode === 'login' ? 'Sign in to your CampusGrid account.' : 'Join 1,500+ students on CampusGrid.'}
              </p>
            </div>

            {/* Mode tabs */}
            <div style={{ display: 'flex', borderRadius: 10, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', padding: 4, marginBottom: 24 }}>
              {(['login', 'register'] as const).map(m => (
                <button key={m} onClick={() => switchMode(m)} style={{
                  flex: 1, padding: '9px', borderRadius: 8, fontSize: 14, fontWeight: 600,
                  border: 'none', cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.2s',
                  background: mode === m ? 'var(--primary)' : 'transparent',
                  color: mode === m ? '#fff' : 'rgba(255,255,255,0.5)',
                  boxShadow: mode === m ? '0 0 20px rgba(79,110,247,0.4)' : 'none',
                }}>
                  {m === 'login' ? 'Sign In' : 'Sign Up'}
                </button>
              ))}
            </div>

            {/* Step indicator (register only) */}
            {mode === 'register' && (
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 28, gap: 0 }}>
                {steps.map((s, i) => (
                  <div key={s.id} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                      <div style={{
                        width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 13, fontWeight: 700, transition: 'all 0.3s',
                        background: i < currentStepIdx ? 'var(--success)' : i === currentStepIdx ? 'var(--primary)' : 'rgba(255,255,255,0.08)',
                        color: i <= currentStepIdx ? '#fff' : 'rgba(255,255,255,0.4)',
                        border: i === currentStepIdx ? '2px solid rgba(79,110,247,0.6)' : '2px solid transparent',
                        boxShadow: i === currentStepIdx ? '0 0 12px rgba(79,110,247,0.5)' : 'none',
                      }}>
                        {i < currentStepIdx ? <i className="bi bi-check-lg" /> : s.num}
                      </div>
                      <span style={{ fontSize: 10, fontWeight: 600, color: i === currentStepIdx ? 'var(--primary)' : 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{s.label}</span>
                    </div>
                    {i < steps.length - 1 && (
                      <div style={{ flex: 1, height: 2, background: i < currentStepIdx ? 'var(--success)' : 'rgba(255,255,255,0.08)', margin: '0 4px', marginBottom: 18, transition: 'background 0.3s' }} />
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Success banner */}
              <div style={{ marginBottom: 16, padding: '12px 16px', borderRadius: 10, background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.4)', color: 'var(--success)', fontSize: 14, textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                <i className="bi bi-check-circle-fill" /> {mode === 'login' ? 'Signed in!' : 'Account created!'} Redirecting…
              </div>

            {/* LOGIN FORM */}
            {mode === 'login' && (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '18px 0', color: 'rgba(255,255,255,0.25)', fontSize: 13 }}>
                  <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
                  Login with Credentials
                  <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
                </div>
                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div style={fieldStyle}>
                    <label style={labelStyle}>College Email</label>
                    <input style={inputStyle} type="email" placeholder="rahul@college.edu.in" value={email} onChange={e => setEmail(e.target.value)} required onFocus={e => (e.target.style.borderColor = 'var(--primary)')} onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.12)')} />
                  </div>
                  <div style={fieldStyle}>
                    <label style={labelStyle}>Password</label>
                    <input style={inputStyle} type="password" placeholder="Your password" value={password} onChange={e => setPassword(e.target.value)} required onFocus={e => (e.target.style.borderColor = 'var(--primary)')} onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.12)')} />
                  </div>
                  {error && <div style={{ padding: '10px 14px', borderRadius: 8, background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#f87171', fontSize: 13 }}>{error}</div>}
                  <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 4, padding: '13px' }} disabled={loading}>
                    {loading ? 'Signing in…' : 'Sign In →'}
                  </button>
                </form>
              </>
            )}

            {/* REGISTER – STEP 1: ACCOUNT */}
            {mode === 'register' && step === 'account' && (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '16px 0', color: 'rgba(255,255,255,0.25)', fontSize: 13 }}>
                  <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
                  Register with Email
                  <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
                </div>
                <form onSubmit={handleRegisterStep1} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div style={fieldStyle}>
                    <label style={labelStyle}>College Email *</label>
                    <input style={inputStyle} type="email" placeholder="yourname@college.edu.in" value={email} onChange={e => setEmail(e.target.value)} required onFocus={e => (e.target.style.borderColor = 'var(--primary)')} onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.12)')} />
                  </div>
                  <div style={fieldStyle}>
                    <label style={labelStyle}>Password *</label>
                    <input style={inputStyle} type="password" placeholder="Min. 6 characters" value={password} onChange={e => setPassword(e.target.value)} required minLength={6} onFocus={e => (e.target.style.borderColor = 'var(--primary)')} onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.12)')} />
                  </div>
                  {error && <div style={{ padding: '10px 14px', borderRadius: 8, background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#f87171', fontSize: 13 }}>{error}</div>}
                  <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '13px' }}>
                    Continue — Select College →
                  </button>
                </form>
              </>
            )}

            {/* REGISTER – STEP 2: COLLEGE */}
            {mode === 'register' && step === 'college' && (
              <form onSubmit={handleRegisterStep2} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={fieldStyle}>
                  <label style={labelStyle}>College / University *</label>
                  <select style={{ ...inputStyle, cursor: 'pointer' }} value={college} onChange={e => setCollege(e.target.value)} required>
                    <option value="" style={{ background: '#0d0e1a' }}>Select your college…</option>
                    {COLLEGES.map(c => <option key={c} value={c} style={{ background: '#0d0e1a' }}>{c}</option>)}
                  </select>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <div style={fieldStyle}>
                    <label style={labelStyle}>Course *</label>
                    <select style={{ ...inputStyle, cursor: 'pointer' }} value={course} onChange={e => setCourse(e.target.value)} required>
                      <option value="" style={{ background: '#0d0e1a' }}>Select…</option>
                      {COURSES.map(c => <option key={c} value={c} style={{ background: '#0d0e1a' }}>{c}</option>)}
                    </select>
                  </div>
                  <div style={fieldStyle}>
                    <label style={labelStyle}>Branch *</label>
                    <select style={{ ...inputStyle, cursor: 'pointer' }} value={branch} onChange={e => setBranch(e.target.value)} required>
                      <option value="" style={{ background: '#0d0e1a' }}>Select…</option>
                      {BRANCHES.map(b => <option key={b} value={b} style={{ background: '#0d0e1a' }}>{b}</option>)}
                    </select>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <div style={fieldStyle}>
                    <label style={labelStyle}>Year *</label>
                    <select style={{ ...inputStyle, cursor: 'pointer' }} value={year} onChange={e => setYear(e.target.value)} required>
                      <option value="" style={{ background: '#0d0e1a' }}>Select…</option>
                      {YEARS.map(y => <option key={y} value={y} style={{ background: '#0d0e1a' }}>{y}</option>)}
                    </select>
                  </div>
                  <div style={fieldStyle}>
                    <label style={labelStyle}>Section</label>
                    <select style={{ ...inputStyle, cursor: 'pointer' }} value={section} onChange={e => setSection(e.target.value)}>
                      <option value="" style={{ background: '#0d0e1a' }}>Select…</option>
                      {SECTIONS.map(s => <option key={s} value={s} style={{ background: '#0d0e1a' }}>Section {s}</option>)}
                    </select>
                  </div>
                </div>

                <div style={fieldStyle}>
                  <label style={labelStyle}>Roll Number / Enrollment ID</label>
                  <input style={inputStyle} type="text" placeholder="e.g. 21CS056" value={rollNo} onChange={e => setRollNo(e.target.value)} onFocus={e => (e.target.style.borderColor = 'var(--primary)')} onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.12)')} />
                </div>

                {error && <div style={{ padding: '10px 14px', borderRadius: 8, background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#f87171', fontSize: 13 }}>{error}</div>}

                <div style={{ display: 'flex', gap: 10 }}>
                  <button type="button" className="btn btn-outline" style={{ flex: 1, justifyContent: 'center', padding: '13px' }} onClick={() => setStep('account')}>← Back</button>
                  <button type="submit" className="btn btn-primary" style={{ flex: 2, justifyContent: 'center', padding: '13px' }}>
                    Continue — Personal Details →
                  </button>
                </div>
              </form>
            )}

            {/* REGISTER – STEP 3: PERSONAL */}
            {mode === 'register' && step === 'personal' && (
              <form onSubmit={handleRegisterFinal} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <div style={{ ...fieldStyle, gridColumn: '1 / -1' }}>
                    <label style={labelStyle}>Full Name *</label>
                    <input style={inputStyle} type="text" placeholder="Rahul Kumar" value={name} onChange={e => setName(e.target.value)} required onFocus={e => (e.target.style.borderColor = 'var(--primary)')} onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.12)')} />
                  </div>
                  <div style={fieldStyle}>
                    <label style={labelStyle}>Phone Number</label>
                    <input style={inputStyle} type="tel" placeholder="+91 9876543210" value={phone} onChange={e => setPhone(e.target.value)} onFocus={e => (e.target.style.borderColor = 'var(--primary)')} onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.12)')} />
                  </div>
                  <div style={fieldStyle}>
                    <label style={labelStyle}>Date of Birth</label>
                    <input style={{ ...inputStyle, colorScheme: 'dark' }} type="date" value={dob} onChange={e => setDob(e.target.value)} onFocus={e => (e.target.style.borderColor = 'var(--primary)')} onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.12)')} />
                  </div>
                  <div style={fieldStyle}>
                    <label style={labelStyle}>Gender</label>
                    <select style={{ ...inputStyle, cursor: 'pointer' }} value={gender} onChange={e => setGender(e.target.value)}>
                      <option value="" style={{ background: '#0d0e1a' }}>Select…</option>
                      {['Male', 'Female', 'Non-binary', 'Prefer not to say'].map(g => <option key={g} value={g} style={{ background: '#0d0e1a' }}>{g}</option>)}
                    </select>
                  </div>
                  <div style={fieldStyle}>
                    <label style={labelStyle}>City / Hometown</label>
                    <input style={inputStyle} type="text" placeholder="Pune, Maharashtra" value={city} onChange={e => setCity(e.target.value)} onFocus={e => (e.target.style.borderColor = 'var(--primary)')} onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.12)')} />
                  </div>
                  <div style={{ ...fieldStyle, gridColumn: '1 / -1' }}>
                    <label style={labelStyle}>Short Bio <span style={{ fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>(optional)</span></label>
                    <textarea style={{ ...inputStyle, resize: 'vertical', minHeight: 80 }} placeholder="Tell your campus what you're about — skills, interests, goals…" value={bio} onChange={e => setBio(e.target.value)} onFocus={e => (e.target.style.borderColor = 'var(--primary)')} onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.12)')} />
                  </div>
                </div>

                {error && <div style={{ padding: '10px 14px', borderRadius: 8, background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', color: '#f87171', fontSize: 13 }}>{error}</div>}

                {/* Summary pill */}
                <div style={{ padding: '10px 14px', borderRadius: 10, background: 'rgba(79,110,247,0.08)', border: '1px solid rgba(79,110,247,0.2)', fontSize: 12, color: 'rgba(255,255,255,0.5)', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {[course, branch, year, section && `Sec ${section}`, college?.split(',')[0]].filter(Boolean).map((v, i) => (
                    <span key={i} style={{ padding: '2px 8px', borderRadius: 999, background: 'rgba(79,110,247,0.15)', border: '1px solid rgba(79,110,247,0.25)', color: 'var(--primary)' }}>{v}</span>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: 10 }}>
                  <button type="button" className="btn btn-outline" style={{ flex: 1, justifyContent: 'center', padding: '13px' }} onClick={() => setStep('college')}>← Back</button>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '13px', gap: 8 }} disabled={loading}>
                    {loading ? 'Creating account…' : <><i className="bi bi-mortarboard-fill" /> Join CampusGrid</>}
                  </button>
                </div>
              </form>
            )}

            {/* Footer */}
            <p style={{ textAlign: 'center', marginTop: 22, fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>
              By continuing you agree to our{' '}
              <Link href="/" style={{ color: 'var(--primary)' }}>Terms</Link>{' '}and{' '}
              <Link href="/" style={{ color: 'var(--primary)' }}>Privacy Policy</Link>
            </p>
          </div>

          {/* Back link */}
          <div style={{ textAlign: 'center', marginTop: 20 }}>
            <Link href="/" style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)', textDecoration: 'none' }}>← Back to CampusGrid</Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
