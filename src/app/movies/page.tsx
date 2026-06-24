// ROUTING CONCEPT: This file is at src/app/movies/page.tsx — making it the /movies route.
// SERVER VS CLIENT CONCEPT: This page stays a Server Component — it has no
// interactivity itself. The SearchBar (Client Component) handles all user input.
// This is the composition pattern: Server Component owns the page structure,
// Client Component owns the interactive part.

import SearchBar from '@/components/SearchBar'
import { movies } from '@/data/movies'

export default function MoviesPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-zinc-900">All Movies</h1>
        <p className="mt-2 text-zinc-500">{movies.length} films in the collection</p>
      </div>
      <SearchBar movies={movies} />
    </div>
  )
}
