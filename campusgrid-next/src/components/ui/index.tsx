// components/ui/index.tsx - Shared dark-themed UI primitives
import { cn } from '@/lib/utils';
import React from 'react';

// ── Badge ──────────────────────────────────────────────────
type BadgeVariant = 'green' | 'blue' | 'violet' | 'amber' | 'rose' | 'cyan' | 'muted';
const badgeStyles: Record<BadgeVariant, string> = {
  green: 'bg-green-500/15 text-green-400',
  blue: 'bg-blue-500/15 text-blue-400',
  violet: 'bg-violet-500/15 text-violet-400',
  amber: 'bg-amber-500/15 text-amber-400',
  rose: 'bg-rose-500/15 text-rose-400',
  cyan: 'bg-cyan-500/15 text-cyan-400',
  muted: 'bg-white/[0.07] text-[#6b8a9e]',
};
export function Badge({ variant = 'muted', children, className }: { variant?: BadgeVariant; children: React.ReactNode; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-600', badgeStyles[variant], className)}>
      {children}
    </span>
  );
}

// ── Card ───────────────────────────────────────────────────
export function Card({ children, className, glow }: { children: React.ReactNode; className?: string; glow?: boolean }) {
  return (
    <div className={cn(
      'bg-[#0d1a24] border border-white/[0.08] rounded-2xl',
      glow && 'border-green-500/20 shadow-[0_0_40px_rgba(34,197,94,0.1),0_4px_24px_rgba(0,0,0,0.4)]',
      className
    )}>
      {children}
    </div>
  );
}

// ── Button ─────────────────────────────────────────────────
type BtnVariant = 'primary' | 'ghost' | 'danger';
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: BtnVariant;
  size?: 'sm' | 'md';
}
export function Button({ variant = 'primary', size = 'md', children, className, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center gap-2 font-semibold rounded-xl transition-all duration-150 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed',
        size === 'sm' ? 'px-3.5 py-1.5 text-xs' : 'px-4 py-2.5 text-[13px]',
        variant === 'primary' && 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-[0_4px_14px_rgba(34,197,94,0.3)] hover:shadow-[0_6px_20px_rgba(34,197,94,0.4)] hover:-translate-y-0.5',
        variant === 'ghost' && 'bg-white/[0.06] text-white border border-white/[0.08] hover:bg-white/[0.1]',
        variant === 'danger' && 'bg-rose-500/15 text-rose-400 border border-rose-500/25 hover:bg-rose-500/25',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

// ── Input ──────────────────────────────────────────────────
export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        'w-full bg-[#122130] border border-white/[0.08] rounded-xl px-4 py-2.5 text-[13.5px] text-white placeholder:text-[#6b8a9e] outline-none transition-colors focus:border-green-500/40 font-inter',
        className
      )}
      {...props}
    />
  )
);
Input.displayName = 'Input';

// ── Textarea ───────────────────────────────────────────────
export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        'w-full bg-[#122130] border border-white/[0.08] rounded-xl px-4 py-2.5 text-[13.5px] text-white placeholder:text-[#6b8a9e] outline-none transition-colors focus:border-green-500/40 font-inter resize-none',
        className
      )}
      {...props}
    />
  )
);
Textarea.displayName = 'Textarea';

// ── Select ─────────────────────────────────────────────────
export const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, children, ...props }, ref) => (
    <select
      ref={ref}
      className={cn(
        'w-full bg-[#122130] border border-white/[0.08] rounded-xl px-4 py-2.5 text-[13.5px] text-white outline-none transition-colors focus:border-green-500/40 font-inter appearance-none cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </select>
  )
);
Select.displayName = 'Select';

// ── SearchBox ──────────────────────────────────────────────
import { Search } from 'lucide-react';
export function SearchBox({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <div className="flex items-center gap-3 bg-[#122130] border border-white/[0.08] rounded-xl px-3.5 py-2.5 focus-within:border-green-500/40 transition-colors">
      <Search className="h-4 w-4 text-[#6b8a9e] shrink-0" />
      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder || 'Search...'}
        className="flex-1 bg-transparent text-[13.5px] text-white placeholder:text-[#6b8a9e] outline-none font-inter"
      />
    </div>
  );
}

// ── FilterPill ─────────────────────────────────────────────
export function FilterPill({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'px-3.5 py-1.5 rounded-full text-[12px] font-semibold border transition-all duration-150 shrink-0',
        active
          ? 'bg-green-500/18 border-green-500/40 text-green-400'
          : 'bg-[#122130] border-white/[0.08] text-[#6b8a9e] hover:text-white hover:border-white/[0.14]'
      )}
    >
      {children}
    </button>
  );
}

// ── Tag ────────────────────────────────────────────────────
export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block px-2.5 py-0.5 rounded-lg bg-white/[0.06] text-[#6b8a9e] text-[11px] font-semibold">
      {children}
    </span>
  );
}

// ── PulseDot ───────────────────────────────────────────────
export function PulseDot({ color = 'green' }: { color?: string }) {
  return (
    <span className="relative inline-flex h-2 w-2">
      <span className={cn('animate-ping absolute inline-flex h-full w-full rounded-full opacity-30', `bg-${color}-400`)} />
      <span className={cn('relative inline-flex rounded-full h-2 w-2', `bg-${color}-400`)} />
    </span>
  );
}

// ── ProgressBar ────────────────────────────────────────────
export function ProgressBar({ value, color = 'green', className }: { value: number; color?: string; className?: string }) {
  const colorMap: Record<string, string> = {
    green: 'from-green-500 to-green-600',
    blue: 'from-blue-500 to-blue-600',
    amber: 'from-amber-500 to-amber-600',
    rose: 'from-rose-500 to-rose-600',
  };
  return (
    <div className={cn('h-1.5 bg-white/[0.07] rounded-full overflow-hidden', className)}>
      <div
        className={cn('h-full rounded-full bg-gradient-to-r transition-all duration-700', colorMap[color] || colorMap.green)}
        style={{ width: `${Math.min(100, value)}%` }}
      />
    </div>
  );
}

// ── Spinner ────────────────────────────────────────────────
export function Spinner() {
  return (
    <div className="flex items-center justify-center p-8">
      <div className="w-8 h-8 rounded-full border-2 border-white/[0.07] border-t-green-500 animate-spin" />
    </div>
  );
}

// ── Section Header ─────────────────────────────────────────
export function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-6">
      <h2 className="font-syne font-bold text-2xl text-white">{title}</h2>
      {subtitle && <p className="text-[#6b8a9e] text-[13.5px] mt-1">{subtitle}</p>}
    </div>
  );
}
