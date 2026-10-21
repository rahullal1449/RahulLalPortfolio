/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#05070c',
          secondary: '#0b0f19',
          tertiary: '#111827',
          card: 'rgba(11, 15, 25, 0.75)',
        },
        surface: {
          DEFAULT: '#0f172a',
          light: '#1e293b',
          border: 'rgba(148, 163, 184, 0.12)',
          'border-focus': 'rgba(96, 165, 250, 0.4)',
        },
        neon: {
          blue: '#0070f3',
          'blue-light': '#38bdf8',
          violet: '#8b5cf6',
          'violet-light': '#c084fc',
          cyan: '#00f5ff',
          pink: '#f43f5e',
        },
        cyber: {
          text: '#f1f5f9',
          muted: '#94a3b8',
          subtle: '#64748b',
          dim: '#475569',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Space Grotesk', 'Rajdhani', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glow 4s ease-in-out infinite alternate',
        'scanline': 'scanline 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        glow: {
          '0%': { opacity: '0.4', filter: 'drop-shadow(0 0 15px rgba(56, 189, 248, 0.3))' },
          '100%': { opacity: '0.8', filter: 'drop-shadow(0 0 25px rgba(139, 92, 246, 0.5))' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        }
      },
      boxShadow: {
        'cyber-glow-blue': '0 0 25px -5px rgba(0, 112, 243, 0.35)',
        'cyber-glow-violet': '0 0 25px -5px rgba(139, 92, 246, 0.35)',
        'cyber-glow-cyan': '0 0 20px -5px rgba(0, 245, 255, 0.3)',
        'glass-edge': 'inset 0 1px 1px 0 rgba(255, 255, 255, 0.08), 0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
