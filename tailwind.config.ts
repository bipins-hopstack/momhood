import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#C0533A',
        'primary-light': '#E8735A',
        secondary: '#F4A261',
        accent: '#2A7D6F',
        'accent-light': '#4FBFAC',
        bg: '#FFF9F6',
        'bg-soft': '#FFF1EB',
        'text-dark': '#2D2018',
        'text-mid': '#5C4033',
        'text-muted': '#917C72',
        'card-bg': '#FFFFFF',
        border: '#EDE0D9',
        // Category colors
        pregnancy: '#F9E4CC',
        'pregnancy-text': '#7A4A10',
        'new-mom': '#FCDCE0',
        'new-mom-text': '#7A2030',
        toddler: '#D4EDDA',
        'toddler-text': '#1A5C30',
        'working-mom': '#D9E8FA',
        'working-mom-text': '#1A3C6A',
        'self-care': '#EDE0F5',
        'self-care-text': '#4A2070',
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['DM Sans', 'system-ui', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
      },
      fontSize: {
        display: ['56px', { lineHeight: '1.1', fontWeight: '700' }],
        'h1': ['40px', { lineHeight: '1.2', fontWeight: '700' }],
        'h2': ['28px', { lineHeight: '1.3', fontWeight: '600' }],
        'h3': ['22px', { lineHeight: '1.4', fontWeight: '600' }],
        'h4': ['18px', { lineHeight: '1.4', fontWeight: '600' }],
        body: ['17px', { lineHeight: '1.75', fontWeight: '400' }],
        caption: ['13px', { lineHeight: '1.6', fontWeight: '400' }],
        label: ['12px', { lineHeight: '1.4', fontWeight: '500' }],
      },
      spacing: {
        0.5: '4px',
        1: '8px',
        1.5: '12px',
        2: '16px',
        2.5: '20px',
        3: '24px',
        3.5: '28px',
        4: '32px',
      },
      borderRadius: {
        button: '10px',
        badge: '8px',
        card: '16px',
        blob: '24px',
      },
      boxShadow: {
        card: '0 2px 16px rgba(45, 32, 24, 0.07)',
      },
      transitionDuration: {
        DEFAULT: '200ms',
      },
      transitionTimingFunction: {
        DEFAULT: 'ease',
      },
      maxWidth: {
        container: '1200px',
      },
    },
  },
  plugins: [],
}
export default config
