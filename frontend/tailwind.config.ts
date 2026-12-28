import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
      colors: {
        'international-orange': '#FF4F00',
        'international-orange-engineering': '#BA160C',
        'disabled': '#9ca3af',
        'disabled-dark': '#4b5563',
        'gray-600': '#4b5563',
        'gray-50': '#f9fafb',
        'bgLight': '#e2deda',
        'bgDark': '#111111',
        'green-500': '#4e9a06',
        'red-500': '#ef4444',
        // /words reads its colors from CSS variables (src/app/words/words.css)
        // so a section can retint the whole page as it scrolls into view.
        'w-bg': 'var(--w-bg)',
        'w-fg': 'var(--w-fg)',
        'w-accent': 'var(--w-accent)',
        'w-line': 'var(--w-line)',
        'w-muted': 'var(--w-muted)',
        'w-faint': 'var(--w-faint)',
      },
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
export default config
