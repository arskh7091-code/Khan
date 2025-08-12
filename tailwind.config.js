/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        emotions: {
          joyful: '#FFD700',
          calm: '#87CEEB',
          anxious: '#FF6B6B',
          sad: '#4682B4',
          angry: '#DC143C',
          grateful: '#32CD32',
          curious: '#9370DB',
          lonely: '#708090',
          excited: '#FF4500',
          hopeful: '#20B2AA'
        }
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        'pulse-slow': 'pulse 3s infinite',
      }
    },
  },
  plugins: [],
}