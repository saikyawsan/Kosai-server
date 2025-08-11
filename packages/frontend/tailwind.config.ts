import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1E1B4B', // Deep indigo
        secondary: '#6B21A8', // Nebula purple
        accent: '#FFD700', // Cosmic gold
        neutral: '#E5E7EB', // Soft silver
        'deep-navy': '#0A0A23',
      },
      fontFamily: {
        sans: ['"Noto Sans Myanmar"', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'starry-gradient': 'linear-gradient(to bottom, #0A0A23, #000000)',
      }
    },
  },
  plugins: [],
}
export default config
