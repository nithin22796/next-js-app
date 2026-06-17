// ROUTING CONCEPT: This is a DYNAMIC route at src/app/genres/[genre]/page.tsx.
// The [genre] folder captures whatever comes after /genres/ in the URL:
//   /genres/action    → params.genre = "action"
//   /genres/drama     → params.genre = "drama"
//   /genres/sci-fi    → params.genre = "sci-fi"
// One file handles all genre pages — no need to create a file per genre.

import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { getMoviesByGenre, getAllGenres } from '@/data/movies'

type Props = {
  params: Promise<{ genre: string }>
}

export default async function GenrePage({ params }: Props) {
  const { genre } = await params
  const genreLabel = genre.charAt(0).toUpperCase() + genre.slice(1)
  const filteredMovies = getMoviesByGenre(genre)

  if (filteredMovies.length === 0) notFound()

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <Link
        href="/genres"
        className="mb-8 inline-flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-900"
      >
        ← All Genres
      </Link>

      <div className="mb-10">
        <h1 className="text-3xl font-bold text-zinc-900">{genreLabel}</h1>
        <p className="mt-2 text-zinc-500">
          {filteredMovies.length} film{filteredMovies.length !== 1 ? 's' : ''}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
        {filteredMovies.map(movie => (
          <Link key={movie.id} href={`/movies/${movie.id}`}>
            <Card className="overflow-hidden transition-shadow hover:shadow-lg">
              <div className="relative aspect-2/3 w-full">
                <Image src={movie.poster} alt={movie.title} fill className="object-cover" />
                <div className="absolute top-2 right-2 rounded bg-black/70 px-2 py-0.5 text-xs font-bold text-amber-400">
                  ★ {movie.rating}
                </div>
              </div>
              <CardContent className="p-3">
                <p className="truncate font-semibold text-zinc-900">{movie.title}</p>
                <p className="mt-0.5 text-xs text-zinc-500">{movie.year}</p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {movie.genre.map(g => (
                    <Badge key={g} variant="secondary" className="text-xs">
                      {g}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
