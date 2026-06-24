// LAYOUT CONCEPT: This is the root layout — it wraps every single page in the app.
// The <Navbar> and <Footer> defined here will persist across all navigations.
// Only the {children} part changes when you navigate between pages.
// Think of it as the "shell" of your app.

import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import Link from 'next/link'
import './globals.css'

const geist = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'CineScope — Movie Discovery',
  description: 'Discover trending movies, browse by genre, and explore detailed reviews.',
}

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold tracking-tight text-zinc-900">
          Cine<span className="text-amber-500">Scope</span>
        </Link>
        <ul className="flex items-center gap-8">
          <li>
            <Link
              href="/"
              className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/movies"
              className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900"
            >
              Movies
            </Link>
          </li>
          <li>
            <Link
              href="/genres"
              className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900"
            >
              Genres
            </Link>
          </li>
          <li>
            <Link
              href="/now-playing"
              className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900"
            >
              Now Playing
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}

function Footer() {
  return (
    <footer className="mt-auto border-t bg-zinc-50 py-8">
      <div className="mx-auto max-w-6xl px-6 text-center text-sm text-zinc-400">
        CineScope — Built to learn Next.js
      </div>
    </footer>
  )
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="flex min-h-screen flex-col bg-white antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
