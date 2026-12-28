import type { Metadata } from 'next'
import Link from 'next/link'

// Ghorman's livestream used to be at this address. He has died, so the
// address now answers with a 404 of his own.
//
// It is an ordinary page on purpose, not a notFound() call: Next answers
// notFound() with an empty, unstyled document and only draws the not-found
// page once its scripts have loaded, so it flashed white before the words
// appeared. This page is simply there, and src/middleware.ts gives it its
// 404 status.
const MESSAGE = 'ghorman is on battleworld in another universe now 💔'

export const metadata: Metadata = {
  title: 'ghorman',
  description: MESSAGE,
  robots: { index: false, follow: false },
}

export default function Ghorman() {
  return (
    <main className="min-h-screen bg-bgLight dark:bg-bgDark p-6 px-4 pt-10 sm:px-5 md:px-6 md:pt-12 lg:px-8 xl:pl-10">
      <div className="text-sm text-gray-600 opacity-50 dark:text-gray-50">
        <Link href="/" className="hover:underline ">
          back
        </Link>
      </div>

      <h1 className="mt-10 text-lg font-bold tracking-tight text-gray-600 dark:text-gray-50">404</h1>

      <p className="mt-4 text-sm text-gray-600 dark:text-gray-50">{MESSAGE}</p>
    </main>
  )
}
