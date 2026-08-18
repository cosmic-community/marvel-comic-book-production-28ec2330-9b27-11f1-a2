import Link from 'next/link'
import type { Comic } from '@/types'
import ComicCard from './ComicCard'

export default function FeaturedComics({ comics }: { comics: Comic[] }) {
  if (!comics || comics.length === 0) return null

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex items-end justify-between mb-8">
        <h2 className="font-comic text-3xl md:text-4xl text-white tracking-wide">
          Featured <span className="text-marvel-red">Comics</span>
        </h2>
        <Link
          href="/comics"
          className="text-marvel-red font-semibold hover:underline text-sm uppercase tracking-wider"
        >
          View All →
        </Link>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {comics.map((comic) => (
          <ComicCard key={comic.id} comic={comic} />
        ))}
      </div>
    </section>
  )
}