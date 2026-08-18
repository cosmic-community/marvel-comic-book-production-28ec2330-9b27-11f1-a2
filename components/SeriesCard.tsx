import Link from 'next/link'
import type { Series } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function SeriesCard({ series }: { series: Series }) {
  const coverUrl = series.metadata?.cover_image?.imgix_url
  const universe = getMetafieldValue(series.metadata?.universe)
  const startYear = getMetafieldValue(series.metadata?.start_year)
  const description = getMetafieldValue(series.metadata?.description)

  return (
    <Link
      href={`/series/${series.slug}`}
      className="group block bg-marvel-gray rounded-lg overflow-hidden border-2 border-transparent hover:border-marvel-red transition-all shadow-lg hover:shadow-marvel-red/30"
    >
      <div className="relative aspect-[16/9] bg-marvel-dark overflow-hidden">
        {coverUrl ? (
          <img
            src={`${coverUrl}?w=800&h=450&fit=crop&auto=format,compress`}
            alt={series.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-600 text-5xl">
            📖
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="absolute bottom-3 left-4 right-4">
          <h3 className="font-comic text-xl text-white tracking-wide group-hover:text-marvel-red transition-colors">
            {series.title}
          </h3>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
          {universe && (
            <span className="bg-marvel-dark px-2 py-1 rounded">
              {universe}
            </span>
          )}
          {startYear && <span>Since {startYear}</span>}
        </div>
        {description && (
          <p className="text-gray-400 text-sm line-clamp-2">{description}</p>
        )}
      </div>
    </Link>
  )
}