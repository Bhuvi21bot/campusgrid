'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { GraduationCap, LayoutDashboard, Menu, X, Moon, Sun } from 'lucide-react';

const LINKS = [
  { href: '#features', label: 'Features' },
  { href: '#clubs', label: 'Clubs' },
  { href: '#opportunities', label: 'Opportunities' },
  { href: '#mentor', label: 'Mentor Connect' },
  { href: '#revaluation', label: 'Revaluation' },
  { href: '/dashboard', label: 'Dashboard' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
      setDark(true);
    }
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  }

  return (
    <header className="sticky top-0 z-50 border-b bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto max-w-7xl px-4 sm:px-8 flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-semibold text-foreground">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md shadow-neon bg-primary/10">
            <GraduationCap className="h-4 w-4 text-primary" />
          </span>
          <span className="text-lg tracking-tight">CampusGrid</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-5 text-sm">
          {LINKS.map(l => (
            <Link key={l.href} href={l.href} className="text-muted-foreground hover:text-foreground transition font-medium">
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Link href="#join" className="hidden sm:inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-neon transition hover:opacity-90">
            <LayoutDashboard className="h-4 w-4" /> Join Now
          </Link>
          <button onClick={toggleTheme} className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-muted-foreground hover:text-foreground transition">
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-md border border-border" onClick={() => setOpen(!open)}>
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t bg-background px-4 py-3 space-y-1">
          {LINKS.map(l => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
              className="block px-3 py-2 rounded-md text-sm text-muted-foreground hover:bg-muted hover:text-foreground transition">
              {l.label}
            </Link>
          ))}
          <Link href="#join" onClick={() => setOpen(false)} className="block mt-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground text-center shadow-neon">
            Join Now
          </Link>
        </div>
      )}
    </header>
  );
}
