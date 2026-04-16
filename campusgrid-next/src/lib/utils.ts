import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function daysLeft(dateStr: string): { text: string; urgent: boolean; closed: boolean } {
  const diff = Math.ceil((new Date(dateStr).getTime() - Date.now()) / 86400000);
  if (diff < 0) return { text: 'Closed', urgent: false, closed: true };
  if (diff === 0) return { text: 'Today!', urgent: true, closed: false };
  if (diff <= 5) return { text: `${diff}d left`, urgent: true, closed: false };
  return { text: `${diff}d left`, urgent: false, closed: false };
}

export function gradeColor(grade: string): string {
  const map: Record<string, string> = {
    O: 'text-green-400 bg-green-500/15',
    'A+': 'text-blue-400 bg-blue-500/15',
    A: 'text-blue-400 bg-blue-500/15',
    'B+': 'text-amber-400 bg-amber-500/15',
    B: 'text-amber-400 bg-amber-500/15',
  };
  return map[grade] ?? 'text-[#6b8a9e] bg-white/[0.07]';
}
