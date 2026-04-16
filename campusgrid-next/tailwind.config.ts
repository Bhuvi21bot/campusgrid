import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    container: { center: true, padding: '2rem', screens: { '2xl': '1400px' } },
    extend: {
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: { DEFAULT: 'hsl(var(--card))', foreground: 'hsl(var(--card-foreground))' },
        primary: { DEFAULT: 'hsl(var(--primary))', foreground: 'hsl(var(--primary-foreground))' },
        secondary: { DEFAULT: 'hsl(var(--secondary))', foreground: 'hsl(var(--secondary-foreground))' },
        muted: { DEFAULT: 'hsl(var(--muted))', foreground: 'hsl(var(--muted-foreground))' },
        accent: { DEFAULT: 'hsl(var(--accent))', foreground: 'hsl(var(--accent-foreground))' },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
      },
      borderRadius: { lg: 'var(--radius)', md: 'calc(var(--radius) - 2px)', sm: 'calc(var(--radius) - 4px)' },
      boxShadow: {
        glow: '0 0 0 1px hsl(var(--ring) / 0.3), 0 0 20px -4px hsl(var(--ring) / 0.4)',
        neon: '0 0 0 1px hsl(var(--primary) / 0.8), 0 0 24px 2px hsl(var(--primary) / 0.5)',
      },
      keyframes: {
        pulseGlow: { '0%,100%': { boxShadow: '0 0 0 0 hsl(var(--ring)/0.5)' }, '50%': { boxShadow: '0 0 20px 4px hsl(var(--ring)/0.45)' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-6px)' } },
      },
      animation: {
        pulseGlow: 'pulseGlow 2.6s ease-in-out infinite',
        float: 'float 3s ease-in-out infinite',
      },
      backgroundImage: {
        grid: "linear-gradient(0deg,transparent 24%,hsl(var(--border)) 25%,hsl(var(--border)) 26%,transparent 27%,transparent 74%,hsl(var(--border)) 75%,hsl(var(--border)) 76%,transparent 77%),linear-gradient(90deg,transparent 24%,hsl(var(--border)) 25%,hsl(var(--border)) 26%,transparent 27%,transparent 74%,hsl(var(--border)) 75%,hsl(var(--border)) 76%,transparent 77%)",
        'radial-faded': 'radial-gradient(60% 60% at 50% 30%, hsl(var(--primary) / 0.12), transparent)',
      },
    },
  },
  plugins: [],
};
export default config;
