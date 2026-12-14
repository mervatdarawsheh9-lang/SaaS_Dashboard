export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        canvas: '#F6F4F0',
        surface: '#FFFFFF',
        subtle: '#EFECE5',
        line: {
          DEFAULT: '#E5E0D8',
          strong: '#D3CCC1',
        },
        ink: {
          DEFAULT: '#211F1B',
          soft: '#4B463E',
          muted: '#7B756A',
          faint: '#A7A099',
        },
        accent: {
          DEFAULT: '#5F7A63',
          hover: '#4E6752',
          ink: '#33472F',
          soft: '#E6EBE4',
        },
        clay: {
          DEFAULT: '#AE7350',
          ink: '#7A4B2E',
          soft: '#F5EAE1',
        },
        gold: {
          DEFAULT: '#A98A3C',
          ink: '#6F5A21',
          soft: '#F4EEDD',
        },
        rose: {
          DEFAULT: '#A65A5A',
          ink: '#7A3A3A',
          soft: '#F5E7E7',
        },
        slate: {
          DEFAULT: '#5D6B76',
          ink: '#3B4650',
          soft: '#E7EBEE',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      // Lifted one step across the board so nothing in the product reads as fine print.
      fontSize: {
        '2xs': ['0.75rem', { lineHeight: '1.1rem' }],
        xs: ['0.8125rem', { lineHeight: '1.2rem' }],
        sm: ['0.9375rem', { lineHeight: '1.45rem' }],
        base: ['1rem', { lineHeight: '1.6rem' }],
        lg: ['1.125rem', { lineHeight: '1.7rem' }],
        xl: ['1.3125rem', { lineHeight: '1.85rem' }],
        '2xl': ['1.625rem', { lineHeight: '2.1rem' }],
        '3xl': ['2rem', { lineHeight: '2.4rem' }],
        '4xl': ['2.5rem', { lineHeight: '2.8rem' }],
        '5xl': ['3.25rem', { lineHeight: '3.4rem' }],
      },
      letterSpacing: {
        tightest: '-0.03em',
      },
      borderRadius: {
        xl: '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(33, 31, 27, 0.04)',
        raised: '0 2px 6px rgba(33, 31, 27, 0.06), 0 1px 2px rgba(33, 31, 27, 0.04)',
        pop: '0 12px 32px -8px rgba(33, 31, 27, 0.18)',
      },
      transitionTimingFunction: {
        soft: 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
    },
  },
  plugins: [],
}
