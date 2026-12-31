export default {
  content: ['./index.html', './*.tsx', './components/**/*.tsx', './utils/**/*.ts'],
  theme: {
    extend: {
      colors: {
        'med-navy': '#1B263B',
        'med-sage': '#66847D',
        'med-offwhite': '#F9F9F9',
        'med-stone': '#8C8C8C',
        'luxury-gold': '#C5A059',
        'border-line': 'rgba(27, 38, 59, 0.06)',
      },
      fontFamily: {
        'serif': ['Playfair Display', 'serif'],
        'sans': ['Montserrat', 'sans-serif'],
      },
      letterSpacing: {
        'widest-nav': '0.2em',
      },
      transitionTimingFunction: {
        'luxury': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      boxShadow: {
        'elevation-1': '0 10px 40px -10px rgba(27, 38, 59, 0.05)',
        'elevation-2': '0 25px 60px -12px rgba(27, 38, 59, 0.12)',
      },
      screens: {
        'xs': '375px',
      },
      keyframes: {
        subtleZoom: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.05)' }
        }
      },
      animation: {
        'subtle-zoom': 'subtleZoom 20s ease-in-out infinite alternate',
      }
    }
  }
}
