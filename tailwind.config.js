/** @type {import('tailwindcss').Config} */


export default {
  content: [],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        'obsidian': '#09090B',
        'surface': '#111114',
        'surface-elevated': '#18181B',
        'border-subtle': '#27272A',
        'ink': '#FAFAFA',
        'ink-muted': '#A1A1AA',
        'ink-dim': '#71717A',
        'emerald-signal': '#10B981',
        'cyan-glow': '#38BDF8',
        'violet-glow': '#A855F7',
      },
    },
    
  },
  plugins: [],
}

