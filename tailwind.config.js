/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        xp: {
          orange: '#FF6B35',
          'orange-light': '#F7941D',
          pink: '#EC1E79',
          'pink-dark': '#C9398B',
          purple: '#5B2A86',
          'purple-dark': '#3E1F6B',
          navy: '#2B1A4A',
          cream: '#FDF6EC',
          'cream-warm': '#FAF3E8',
          dark: '#1A0F2E',
          'dark-surface': '#23153C',
          'dark-card': '#2E1C4E',
        },
      },
      backgroundImage: {
        'xp-gradient': 'linear-gradient(135deg, #FF6B35 0%, #EC1E79 50%, #5B2A86 100%)',
        'xp-gradient-reverse': 'linear-gradient(135deg, #5B2A86 0%, #EC1E79 50%, #FF6B35 100%)',
        'xp-gradient-soft': 'linear-gradient(135deg, rgba(255,107,53,0.12) 0%, rgba(236,30,121,0.12) 50%, rgba(91,42,134,0.12) 100%)',
        'xp-gradient-card': 'linear-gradient(180deg, rgba(255,255,255,0.9) 0%, rgba(253,246,236,0.6) 100%)',
      },
      boxShadow: {
        'xp-glow': '0 0 25px -5px rgba(236, 30, 121, 0.4)',
        'xp-glow-lg': '0 0 45px -5px rgba(255, 107, 53, 0.45)',
        'xp-soft': '0 10px 30px -10px rgba(43, 26, 74, 0.08)',
        'xp-card': '0 15px 35px -5px rgba(43, 26, 74, 0.07), 0 5px 15px rgba(0, 0, 0, 0.03)',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
