import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ocean: {
          900: '#1E3A8A',
          600: '#3B82F6',
        },
        coral: '#F97316',
        mint: '#10B981',
        charcoal: '#1F2937',
        soft: {
          gray: '#F8FAFC',
          border: '#E2E8F0',
        },
      },
      borderRadius: {
        xl: '16px',
      },
      boxShadow: {
        soft: '0 10px 30px rgba(30, 58, 138, 0.12)',
        glass: '0 8px 24px rgba(2, 6, 23, 0.12)',
      },
      backdropBlur: {
        md: '12px',
      },
      fontFamily: {
        display: ['Inter', 'SF Pro Display', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
} satisfies Config;

