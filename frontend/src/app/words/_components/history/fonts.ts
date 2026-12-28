import { Inter } from 'next/font/google'

// The first two versions of the homepage were set in Inter. It's only needed
// inside the site-history widget, so it isn't preloaded: the browser fetches
// it the first time one of those versions is on screen.
export const interForHistory = Inter({ subsets: ['latin'], preload: false, display: 'swap' })

// Indexed by SceneItem.f
export const ERA_FONTS = [
  interForHistory.style.fontFamily,
  // What Tailwind's `font-serif` resolved to (New York on Apple devices).
  'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',
  'var(--tx-02), ui-monospace, SFMono-Regular, Menlo, monospace',
]
