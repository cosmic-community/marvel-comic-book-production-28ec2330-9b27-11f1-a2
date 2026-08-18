import Link from 'next/link'
import type { Series } from '@/types'
import SeriesCard from './SeriesCard'

export default function FeaturedSeries({ series }: { series: Series[] }) {
  if (!series || series.length === 0) return null

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex items-end justify-between mb-8">
        <h2 className="font-comic text-3xl md:text-4xl text-white tracking-wide">
          Featured <span className="text-marvel-red">Series</span>
        </h2>
        <Link
          href="/series"
          className="text-marvel-red font-semibold hover:underline text-sm uppercase tracking-wider"
        >
          View All →
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {series.map((s) => (
          <SeriesCard key={s.id} series={s} />
        ))}
      </div>
    </section>
  )
}