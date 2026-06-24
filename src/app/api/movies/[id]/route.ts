// DATA FETCHING CONCEPT: Dynamic Route Handler.
// File: app/api/movies/[id]/route.ts → GET /api/movies/1, /api/movies/5, etc.
//
// The [id] segment works the same as in page routes — it captures
// whatever comes after /api/movies/ in the URL.
//
// Returns 404 with a JSON error if the movie is not found —
// proper API error handling, not an HTML error page.

import { getMovieById } from '@/data/movies'

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const movie = getMovieById(id)

  if (!movie) {
    return Response.json({ error: 'Movie not found' }, { status: 404 })
  }

  return Response.json(movie)
}
