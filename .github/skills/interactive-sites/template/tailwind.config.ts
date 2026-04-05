import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ms: {
          red: '#F25022',
          green: '#7FBA00',
          blue: '#00A4EF',
          yellow: '#FFB900',
          primary: '#0078D4',
          'dark-green': '#107C10',
          purple: '#5C2D91',
          orange: '#D83B01',
          teal: '#008272',
        },
        neutral: {
          text: '#323130',
          secondary: '#605E5C',
          bg: '#F9F9F9',
          card: '#FFFFFF',
          border: '#E1DFDD',
          subtle: '#D2D0CE',
        },
        sidebar: {
          bg: '#1B1B1F',
          hover: '#2D2D30',
          active: '#0078D4',
        },
      },
      fontFamily: {
        sans: ['"Segoe UI"', 'Tahoma', 'Geneva', 'Verdana', 'sans-serif'],
      },
      fontSize: {
        h1: ['24px', { lineHeight: '1.3', fontWeight: '700' }],
        h2: ['20px', { lineHeight: '1.4', fontWeight: '600' }],
        h3: ['16px', { lineHeight: '1.5', fontWeight: '600' }],
        body: ['14px', { lineHeight: '1.6' }],
        meta: ['12px', { lineHeight: '1.5' }],
        tiny: ['10px', { lineHeight: '1.4' }],
      },
      borderRadius: {
        card: '12px',
      },
      boxShadow: {
        card: '0 2px 4px rgba(0,0,0,0.08)',
        'card-hover': '0 4px 16px rgba(0,0,0,0.12)',
        'card-active': '0 0 0 3px rgba(0,120,212,0.3)',
      },
    },
  },
  plugins: [],
} satisfies Config;
