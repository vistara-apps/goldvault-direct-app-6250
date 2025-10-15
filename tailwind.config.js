/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: 'hsl(45, 100%, 97%)',
          500: 'hsl(45, 95%, 50%)',
          600: 'hsl(45, 85%, 45%)',
          700: 'hsl(45, 75%, 40%)',
        },
        accent: {
          500: 'hsl(35, 85%, 55%)',
          600: 'hsl(35, 75%, 50%)',
        },
        trust: {
          500: 'hsl(217, 91%, 60%)',
          600: 'hsl(217, 81%, 55%)',
        },
        success: {
          500: 'hsl(142, 76%, 36%)',
          600: 'hsl(142, 66%, 31%)',
        },
        surface: {
          DEFAULT: 'hsl(0, 0%, 100%)',
          hover: 'hsl(45, 100%, 97%)',
        },
        border: 'hsl(45, 20%, 88%)',
        'text-muted': 'hsl(0, 0%, 45%)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display': ['3rem', { lineHeight: '1.1', fontWeight: '700' }],
      },
      borderRadius: {
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(45, 20%, 20%, 0.08)',
        'card-hover': '0 8px 32px hsla(45, 30%, 20%, 0.12)',
        'modal': '0 16px 48px hsla(0, 0%, 0%, 0.15)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}