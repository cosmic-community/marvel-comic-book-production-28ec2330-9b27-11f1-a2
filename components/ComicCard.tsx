import Link from 'next/link'
import type { Comic } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function ComicCard({ comic }: { comic: Comic }) {
  const coverUrl = comic.metadata?.cover_image?.imgix_url
  const issueNumber = getMetafieldValue(comic.metadata?.issue_number)
  const seriesTitle = comic.metadata?.series?.title
  const releaseDate = comic.metadata?.release_date

  return (
    <Link
      href={`/comics/${comic.slug}`}
      className="group block bg-marvel-gray rounded-lg overflow-hidden border-2 border-transparent hover:border-marvel-red transition-all shadow-lg hover:shadow-marvel-red/30"
    >
      <div className="relative aspect-[2/3] bg-marvel-dark overflow-hidden">
        {coverUrl ? (
          <img
            src={`${coverUrl}?w=600&h=900&fit=crop&auto=format,compress`}
            alt={comic.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-600 text-5xl">
            📚
          </div>
        )}
        {issueNumber && (
          <span className="absolute top-2 right-2 bg-marvel-red text-white text-xs font-bold px-2 py-1 rounded">
            #{issueNumber}
          </span>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-comic text-lg text-white tracking-wide group-hover:text-marvel-red transition-colors line-clamp-1">
          {comic.title}
        </h3>
        {seriesTitle && (
          <p className="text-gray-400 text-sm mt-1 line-clamp-1">
            {seriesTitle}
          </p>
        )}
        {releaseDate && (
          <p className="text-gray-500 text-xs mt-2">
            {new Date(releaseDate).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
            })}
          </p>
        )}
      </div>
    </Link>
  )
}