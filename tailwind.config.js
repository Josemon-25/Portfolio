/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#08090D',
        surface: '#10121A',
        card: '#151823',
        ink: '#F5F5F7',
        muted: '#A1A1AA',
        violetAccent: '#8B5CF6',
        blueAccent: '#3B82F6',
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['"Inter"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        jakarta: ['"Plus Jakarta Sans"', '"Inter"', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      borderRadius: {
        card: '1rem',
        pill: '9999px',
      },
    },
  },
  plugins: [],
};
