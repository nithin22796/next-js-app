// SERVER VS CLIENT CONCEPT: This component MUST be a Client Component.
// It uses useState to track whether a movie is in the watchlist,
// and onClick to toggle it. Both require the browser — they don't
// exist on the server. Without "use client", this file would throw an error.
//
// Notice how the parent page (movie detail) stays a Server Component —
// only this small interactive piece opts into the browser.

"use client"

import { useState } from 'react'
import { Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'

type Props = {
  movieId: string
  title: string
}

export default function WatchlistButton({ movieId, title }: Props) {
  const [saved, setSaved] = useState(false)

  return (
    <Button
      onClick={() => setSaved(!saved)}
      variant={saved ? 'default' : 'outline'}
      className={saved ? 'bg-rose-500 hover:bg-rose-600 text-white border-rose-500' : ''}
      aria-label={saved ? `Remove ${title} from watchlist` : `Add ${title} to watchlist`}
    >
      <Heart
        size={16}
        className={saved ? 'fill-white' : ''}
      />
      {saved ? 'Saved' : 'Add to Watchlist'}
    </Button>
  )
}
