/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: '#14123a',
        panel: '#fbfaff',
        blue: {
          DEFAULT: '#4f6bff',
          soft: '#eef1ff',
        },
        coral: {
          DEFAULT: '#ff6b6b',
          soft: '#fff0f0',
        },
        sun: {
          DEFAULT: '#ffc145',
          soft: '#fff8e6',
        },
        mint: {
          DEFAULT: '#2fd6a3',
          soft: '#e9fbf5',
        },
        violet: {
          DEFAULT: '#9b5cff',
          soft: '#f4eeff',
        },
      },
      fontFamily: {
        heading: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['Figtree', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'soft': '0 10px 30px -10px rgba(20, 18, 58, 0.12)',
        'window': '0 24px 60px -14px rgba(20, 18, 58, 0.24), 0 4px 16px -4px rgba(20, 18, 58, 0.08)',
        'window-active': '0 32px 72px -12px rgba(20, 18, 58, 0.34), 0 0 0 1px rgba(79, 107, 255, 0.22)',
        'dock': '0 18px 42px -10px rgba(20, 18, 58, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.7)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
};
