/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: '#0F9D94',
        'primary-hover': '#0B7D75',
        app: '#F5F6FA',
        ink: '#1F2937',
        muted: '#6B7280',
        line: '#E5E7EB',
        night: '#0B0B0F',
        'night-card': '#17171C',
        'night-input': '#1E1E25',
      },
      boxShadow: { soft: '0 4px 18px rgba(31,41,55,.06)' },
    },
  },
  plugins: [],
};
