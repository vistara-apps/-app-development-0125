/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(0 0% 97%)',
        text: 'hsl(0 0% 15%)',
        accent: 'hsl(40 90% 60%)',
        primary: 'hsl(240 70% 50%)',
        surface: 'hsl(0 0% 100%)',
        warm: {
          50: 'hsl(45 100% 95%)',
          100: 'hsl(45 90% 88%)',
          200: 'hsl(43 85% 78%)',
          300: 'hsl(41 80% 68%)',
          400: 'hsl(40 75% 58%)',
          500: 'hsl(38 70% 48%)',
          600: 'hsl(36 65% 38%)',
          700: 'hsl(34 60% 28%)',
          800: 'hsl(32 55% 18%)',
          900: 'hsl(30 50% 12%)'
        }
      },
      borderRadius: {
        'xs': '4px',
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px'
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px'
      },
      boxShadow: {
        'card': '0 8px 24px hsla(0, 0%, 0%, 0.08)',
        'modal': '0 12px 36px hsla(0, 0%, 0%, 0.12)'
      },
      animation: {
        'fade-in': 'fadeIn 0.25s cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.22,1,0.36,1)',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      }
    },
  },
  plugins: [],
}