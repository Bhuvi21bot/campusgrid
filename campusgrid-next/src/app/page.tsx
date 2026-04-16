'use client';
import Layout from '@/components/Layout';
import Link from 'next/link';

const FEATURES = [
  { icon: 'bi-people-fill', title: 'Student Network', desc: 'LinkedIn-style profiles with skills, projects, CGPA and peer-to-peer connections.', href: '/network', color: '#4f6ef7', bg: 'rgba(79,110,247,0.12)' },
  { icon: 'bi-grid-fill', title: 'Club Hub', desc: 'Every campus club in one place — recruitment, events, and direct applications.', href: '/clubs', color: '#7c5cf6', bg: 'rgba(124,92,246,0.12)' },
  { icon: 'bi-lightning-charge-fill', title: 'Opportunity Feed', desc: 'Live internships, hackathons, workshops and competitions filtered for you.', href: '/opportunities', color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
  { icon: 'bi-person-lines-fill', title: 'Mentor Connect', desc: 'Get matched with seniors and alumni for career, placements and project guidance.', href: '/mentors', color: '#22c55e', bg: 'rgba(34,197,94,0.12)' },
  { icon: 'bi-file-earmark-text-fill', title: 'Exam Services', desc: 'Submit and track revaluation requests with real-time result updates.', href: '/revaluation', color: '#ec4899', bg: 'rgba(236,72,153,0.12)' },
  { icon: 'bi-bar-chart-fill', title: 'Academic Dashboard', desc: 'GPA tracker, attendance monitor, grade history and semester analytics.', href: '/dashboard', color: '#14b8a6', bg: 'rgba(20,184,166,0.12)' },
];

const HOW_STEPS = [
  { num: '01', title: 'Create Your Profile', desc: 'Set up your campus identity — branch, year, skills, projects and open-to-connect status.', icon: 'bi-person-plus-fill' },
  { num: '02', title: 'Explore the Ecosystem', desc: 'Browse students, join clubs, discover opportunities and connect with senior mentors.', icon: 'bi-compass-fill' },
  { num: '03', title: 'Connect & Grow', desc: 'Build real connections, land internships, find mentors and never miss an opportunity.', icon: 'bi-rocket-takeoff-fill' },
];

const STATS = [
  { num: '4,200+', label: 'Students', icon: 'bi-mortarboard-fill', color: 'var(--primary)' },
  { num: '38', label: 'Clubs', icon: 'bi-building-fill', color: 'var(--accent)' },
  { num: '120+', label: 'Opportunities', icon: 'bi-briefcase-fill', color: 'var(--warning)' },
  { num: '200+', label: 'Mentors', icon: 'bi-person-workspace', color: 'var(--success)' },
];

const TESTIMONIALS = [
  { name: 'Priya Sharma', branch: 'CSE · 3rd Year', text: 'Found my Google internship through CampusGrid. The opportunity feed is incredible!', avatar: 'PS', color: 'var(--primary)' },
  { name: 'Arjun Verma', branch: 'ECE · 4th Year', text: 'My mentor from CampusGrid helped me crack Qualcomm. Seniors here actually care about juniors growth.', avatar: 'AV', color: 'var(--accent)' },
  { name: 'Sneha Patel', branch: 'DS · 3rd Year', text: 'Joined 3 clubs through CampusGrid. The club hub makes it so easy to find your tribe.', avatar: 'SP', color: 'var(--success)' },
];

export default function HomePage() {
  return (
    <Layout>
      <section className="relative flex items-center overflow-hidden" style={{ minHeight: 'calc(100vh - 64px)' }}>
        <div className="container relative z-10">
          <div className="flex items-center gap-16 py-20 flex-wrap lg:flex-nowrap">
            <div className="flex-1 min-w-0">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border mb-8 text-xs font-semibold tracking-wider"
                style={{ borderColor: 'var(--primary)', background: 'var(--primary-subtle)', color: 'var(--primary)' }}>
                <i className="bi bi-stars" /> Unified Campus Platform
              </div>
              <h1 className="font-black leading-tight mb-4" style={{ fontSize: 'clamp(3rem,8vw,5.5rem)', color: 'var(--text)' }}>
                Your Entire<br /><span style={{ color: 'var(--primary)' }}>Campus Grid.</span>
              </h1>
              <p className="mb-10 leading-relaxed" style={{ maxWidth: 480, color: 'var(--text2)', fontSize: 18 }}>
                Connect with peers, discover clubs, land internships, and track your academic progress — all in one premium ecosystem.
              </p>
              <div className="flex gap-4 flex-wrap mb-10">
                <Link href="/dashboard" className="btn btn-primary btn-lg" style={{ textDecoration: 'none' }}>
                  <i className="bi bi-grid-fill" /> Get Started
                </Link>
                <Link href="/revaluation" className="btn btn-outline btn-lg" style={{ textDecoration: 'none' }}>
                  Exam Portal
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6 flex-shrink-0 w-full" style={{ maxWidth: 460 }}>
              {STATS.map(s => (
                <div key={s.label} className="card p-8 flex flex-col group cursor-default transition-all duration-300"
                  style={{ borderBottom: `4px solid ${s.color}` }}>
                  <i className={`bi ${s.icon} mb-4 text-2xl`} style={{ color: s.color }} />
                  <div className="font-black leading-none mb-2" style={{ fontSize: '2.4rem', color: s.color }}>
                    {s.num}
                  </div>
                  <div className="text-sm font-semibold opacity-60 uppercase letter-spacing-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-32" style={{}}>
        <div className="container">
          <div className="text-center mb-20">
            <div className="section-label">Features</div>
            <h2 className="section-title">Everything you need, unified</h2>
          </div>
          <div className="grid gap-6" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))' }}>
            {FEATURES.map(f => (
              <Link key={f.title} href={f.href} style={{ textDecoration: 'none' }}>
                <div className="card p-8 h-full transition-all duration-300 hover:scale-[1.02]">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6" style={{ background: f.bg, color: f.color, border: `1px solid ${f.color}22` }}>
                    <i className={`bi ${f.icon} text-xl`} />
                  </div>
                  <h3 className="font-bold text-lg mb-3" style={{ color: 'var(--text)' }}>{f.title}</h3>
                  <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text2)' }}>{f.desc}</p>
                  <div className="text-xs font-bold uppercase tracking-widest flex items-center gap-2" style={{ color: f.color }}>
                    Explore <i className="bi bi-arrow-right" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══ HOW IT WORKS ══ */}
      <section className="py-24">
        <div className="container">
          <div className="text-center mb-16">
            <div className="section-label">Simple Onboarding</div>
            <h2 className="section-title">How CampusGrid works</h2>
            <p className="section-sub mx-auto" style={{ maxWidth: 460 }}>
              Get started in under 2 minutes. No approvals, no waiting — just your campus in one place.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-8 relative">
            <div className="absolute top-12 left-1/6 right-1/6 h-px"
              style={{ background: 'linear-gradient(to right, rgba(79,110,247,0.4), rgba(124,92,246,0.4), rgba(79,110,247,0.4))', left: '16.66%', right: '16.66%' }} />
            {HOW_STEPS.map((s, i) => (
              <div key={s.num} className="text-center relative z-10">
                <div className="w-24 h-24 rounded-3xl flex flex-col items-center justify-center mx-auto mb-7 relative"
                  style={{ background: 'linear-gradient(135deg,var(--primary),var(--accent))', boxShadow: '0 0 40px rgba(79,110,247,0.3)' }}>
                  <i className={`bi ${s.icon} text-3xl text-white`} />
                  <div className="absolute -top-3 -right-3 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{ background: 'var(--bg)', border: '2px solid var(--primary)', color: 'var(--primary)' }}>
                    {i + 1}
                  </div>
                </div>
                <div className="text-xs font-black tracking-widest uppercase mb-2" style={{ color: 'var(--primary)' }}>{s.num}</div>
                <h3 className="text-lg font-bold text-white mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>{s.title}</h3>
                <p className="text-sm leading-relaxed mx-auto" style={{ color: 'var(--text2)', maxWidth: 260 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ TESTIMONIALS ══ */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-12">
            <div className="section-label">Student Stories</div>
            <h2 className="section-title">What students are saying</h2>
          </div>
          <div className="grid grid-cols-3 gap-5">
            {TESTIMONIALS.map(t => (
              <div key={t.name} className="card p-7">
                <div className="text-4xl mb-4 leading-none" style={{ color: 'var(--primary)', fontFamily: 'Georgia, serif' }}>"</div>
                <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text2)' }}>{t.text}</p>
                <div className="flex items-center gap-3 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0"
                    style={{ background: t.color + '22', border: `2px solid ${t.color}55`, color: t.color }}>
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-sm text-white">{t.name}</div>
                    <div className="text-xs" style={{ color: 'var(--text3)' }}>{t.branch}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA BANNER ══ */}
      <section className="py-24">
        <div className="container">
          <div className="text-center mx-auto rounded-3xl relative overflow-hidden py-20 px-12"
            style={{ maxWidth: 640, background: 'linear-gradient(135deg,rgba(79,110,247,0.14),rgba(124,92,246,0.14))', border: '1px solid rgba(79,110,247,0.3)' }}>
            <div className="absolute inset-0 pointer-events-none"
              style={{ backgroundImage: 'radial-gradient(circle, rgba(79,110,247,0.1) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
            <div className="relative z-10">
              <i className="bi bi-mortarboard-fill text-6xl mb-6 block" style={{ color: 'var(--primary)' }} />
              <h2 className="font-black mb-3" style={{ fontSize: 'clamp(1.8rem,3.5vw,2.6rem)', fontFamily: 'Poppins, sans-serif', color: '#fff' }}>
                Join CampusGrid Today
              </h2>
              <p className="mb-9 leading-relaxed" style={{ fontSize: 16, color: 'var(--text2)' }}>
                Connect with 4,200+ students, 200+ mentors, and 120+ live opportunities — all in one campus super-app.
              </p>
              <div className="flex gap-3 justify-center flex-wrap">
                <Link href="/auth" className="btn btn-primary btn-lg flex items-center gap-2" style={{ textDecoration: 'none' }}>
                  <i className="bi bi-person-plus-fill" /> Create Free Account
                </Link>
                <Link href="/network" className="btn btn-outline btn-lg flex items-center gap-2" style={{ textDecoration: 'none' }}>
                  <i className="bi bi-people-fill" /> Browse Network
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
