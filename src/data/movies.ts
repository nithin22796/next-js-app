export type Movie = {
  id: string
  title: string
  genre: string[]
  rating: number
  year: number
  description: string
  poster: string
  status: 'now-playing' | 'trending' | 'upcoming'
}

export const movies: Movie[] = [
  {
    id: '1',
    title: 'The Last Horizon',
    genre: ['Sci-Fi', 'Adventure'],
    rating: 8.4,
    year: 2024,
    description: 'A crew of astronauts ventures beyond the known galaxy, only to discover that the universe holds secrets humanity was never meant to find.',
    poster: 'https://picsum.photos/seed/1/300/450',
    status: 'now-playing',
  },
  {
    id: '2',
    title: 'Ember Falls',
    genre: ['Drama', 'Romance'],
    rating: 7.9,
    year: 2024,
    description: 'Two strangers meet at a remote mountain lodge during a storm. What begins as reluctant coexistence slowly becomes something neither expected.',
    poster: 'https://picsum.photos/seed/2/300/450',
    status: 'trending',
  },
  {
    id: '3',
    title: 'Iron Protocol',
    genre: ['Action', 'Thriller'],
    rating: 7.2,
    year: 2024,
    description: 'A former special ops agent is pulled back into the field when a classified weapons program she helped design is stolen by an unknown group.',
    poster: 'https://picsum.photos/seed/3/300/450',
    status: 'now-playing',
  },
  {
    id: '4',
    title: 'Hollow Crown',
    genre: ['Drama', 'History'],
    rating: 8.7,
    year: 2023,
    description: 'The untold story of a medieval queen who quietly dismantled a corrupt empire from within — using diplomacy, patience, and calculated sacrifice.',
    poster: 'https://picsum.photos/seed/4/300/450',
    status: 'trending',
  },
  {
    id: '5',
    title: 'Neon Ghosts',
    genre: ['Sci-Fi', 'Thriller'],
    rating: 7.6,
    year: 2024,
    description: 'In a city where memories can be bought and sold, a detective investigates a murder where the only witness has had their entire past erased.',
    poster: 'https://picsum.photos/seed/5/300/450',
    status: 'now-playing',
  },
  {
    id: '6',
    title: 'The Quiet Deep',
    genre: ['Horror', 'Mystery'],
    rating: 7.1,
    year: 2024,
    description: 'A marine biologist stationed at an underwater research facility begins to suspect that something ancient and intelligent is watching them from below.',
    poster: 'https://picsum.photos/seed/6/300/450',
    status: 'upcoming',
  },
  {
    id: '7',
    title: 'Golden Mile',
    genre: ['Comedy', 'Drama'],
    rating: 8.1,
    year: 2023,
    description: 'Three retired schoolteachers embark on a road trip to settle a 40-year-old bet — and end up rediscovering what it means to truly live.',
    poster: 'https://picsum.photos/seed/7/300/450',
    status: 'trending',
  },
  {
    id: '8',
    title: 'Fracture Point',
    genre: ['Action', 'Sci-Fi'],
    rating: 6.9,
    year: 2024,
    description: 'When a massive earthquake reveals an underground structure of unknown origin beneath a major city, a rescue team discovers it was never built by humans.',
    poster: 'https://picsum.photos/seed/8/300/450',
    status: 'now-playing',
  },
  {
    id: '9',
    title: 'Soft Landing',
    genre: ['Romance', 'Comedy'],
    rating: 7.4,
    year: 2024,
    description: 'A travel writer who has visited 60 countries but never felt at home falls for a local baker in a small Portuguese town — and has to choose.',
    poster: 'https://picsum.photos/seed/9/300/450',
    status: 'upcoming',
  },
  {
    id: '10',
    title: 'The Verdict',
    genre: ['Drama', 'Thriller'],
    rating: 8.9,
    year: 2023,
    description: 'A high-profile murder trial takes an unexpected turn when new evidence surfaces that could exonerate the accused — or expose a far darker truth.',
    poster: 'https://picsum.photos/seed/10/300/450',
    status: 'trending',
  },
  {
    id: '11',
    title: 'Wildfire Season',
    genre: ['Adventure', 'Drama'],
    rating: 7.8,
    year: 2024,
    description: 'A crew of elite wildfire fighters battles an unprecedented blaze in the Pacific Northwest while confronting the personal demons they each carry into the field.',
    poster: 'https://picsum.photos/seed/11/300/450',
    status: 'now-playing',
  },
  {
    id: '12',
    title: 'Paper Lanterns',
    genre: ['Mystery', 'Drama'],
    rating: 8.3,
    year: 2023,
    description: 'A journalist investigating a series of disappearances in a quiet coastal town discovers that the community has been keeping a secret for over a century.',
    poster: 'https://picsum.photos/seed/12/300/450',
    status: 'upcoming',
  },
]

export function getMovieById(id: string): Movie | undefined {
  return movies.find(m => m.id === id)
}

export function getMoviesByGenre(genre: string): Movie[] {
  return movies.filter(m =>
    m.genre.map(g => g.toLowerCase()).includes(genre.toLowerCase())
  )
}

export function getAllGenres(): string[] {
  const genres = movies.flatMap(m => m.genre)
  return [...new Set(genres)].sort()
}

export function getFeaturedMovies(): Movie[] {
  return movies.filter(m => m.status === 'trending').slice(0, 4)
}
