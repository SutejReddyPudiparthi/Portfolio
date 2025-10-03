// tailwind.config.js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        blob: {
          '0%': { transform: 'scale(1)' },
          '33%': { transform: 'scale(1.2)' },
          '66%': { transform: 'scale(0.8)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        blob: 'blob 10s infinite',
      },
      colors: {
        'background-blue': '#11224D',
        'primary-blue': '#2563eb',
        'accent-blue': '#60a5fa',
        'soft-blue': '#F1F6F9',
      },
      boxShadow: {
        'neon-blue': '0 0 32px 4px #2563eb, 0 0 64px 12px #60a5fa',
      },
      backgroundImage: {
        'skills-gradient':
          'linear-gradient(38.73deg, rgba(37,99,235,0.18) 0%, rgba(96,165,250,0) 50%), linear-gradient(141.27deg, rgba(37,99,235,0) 50%, rgba(96,165,250,0.16) 100%)',
        'blue-gradient':
          'linear-gradient(90deg, #2563eb 0%, #60a5fa 100%)',
      },
    },
  },
  plugins: [],
};
