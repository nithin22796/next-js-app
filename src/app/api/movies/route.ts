// DATA FETCHING CONCEPT: This is a Route Handler — an API endpoint inside Next.js.
// File: app/api/movies/route.ts → GET /api/movies
//
// Use Route Handlers when:
// - The browser needs data AFTER the page loads (user action, interval)
// - The endpoint needs to be shared with other clients (mobile app, etc.)
// - You need to control headers, status codes, or response format
//
// Unlike Server Components, Route Handlers respond to requests at runtime,
// not just at page load time.

import { movies } from '@/data/movies'

export async function GET() {
  return Response.json(movies)
}
