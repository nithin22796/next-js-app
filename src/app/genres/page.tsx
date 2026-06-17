// ROUTING CONCEPT: This file creates the /genres route.
// It shows all available genres as clickable cards.
// Each genre links to /genres/[genre] — a dynamic route handled by the [genre] folder.

import Link from 'next/link'
import { getAllGenres, movies } from '@/data/movies'
import { Card, CardContent } from '@/components/ui/card'

export default function GenresPage() {
  const genres = getAllGenres()

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-zinc-900">Browse by Genre</h1>
        <p className="mt-2 text-zinc-500">Find films that match your mood</p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {genres.map(genre => {
          const count = movies.filter(m => m.genre.includes(genre)).length
          return (
            <Link key={genre} href={`/genres/${genre.toLowerCase()}`}>
              <Card className="transition-shadow hover:shadow-md">
                <CardContent className="flex flex-col p-6">
                  <span className="text-lg font-semibold text-zinc-900">{genre}</span>
                  <span className="mt-1 text-sm text-zinc-400">{count} film{count !== 1 ? 's' : ''}</span>
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
