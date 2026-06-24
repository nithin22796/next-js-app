// SERVER VS CLIENT CONCEPT: SearchBar must be a Client Component because
// it responds to user input (onChange) and tracks state (useState).
// The filtering happens in the browser as the user types — not on the server.
//
// The parent page (MoviesPage) is still a Server Component — it fetches
// no data and has no interactivity itself. It just passes the movies array
// down to SearchBar, which handles all the interactive filtering.

"use client"

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import type { Movie } from '@/data/movies'

type Props = {
  movies: Movie[]
}

export default function SearchBar({ movies }: Props) {
  const [query, setQuery] = useState('')

  const filtered = movies.filter(m =>
    m.title.toLowerCase().includes(query.toLowerCase()) ||
    m.genre.some(g => g.toLowerCase().includes(query.toLowerCase()))
  )

  return (
    <div>
      <Input
        type="text"
        placeholder="Search by title or genre..."
        value={query}
        onChange={e => setQuery(e.target.value)}
        className="mb-8 max-w-md"
      />

      {filtered.length === 0 ? (
        <p className="text-zinc-400">No movies match &ldquo;{query}&rdquo;</p>
      ) : (
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map(movie => (
            <Link key={movie.id} href={`/movies/${movie.id}`}>
              <Card className="overflow-hidden transition-shadow hover:shadow-lg">
                <div className="relative aspect-2/3 w-full">
                  <Image
                    src={movie.poster}
                    alt={movie.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-2 right-2 rounded bg-black/70 px-2 py-0.5 text-xs font-bold text-amber-400">
                    ★ {movie.rating}
                  </div>
                </div>
                <CardContent className="p-3">
                  <p className="truncate font-semibold text-zinc-900">{movie.title}</p>
                  <p className="mt-0.5 text-xs text-zinc-500">{movie.year}</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {movie.genre.map(g => (
                      <Badge key={g} variant="secondary" className="text-xs">{g}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
