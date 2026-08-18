import { getAllSeries } from '@/lib/cosmic'
import SeriesCard from '@/components/SeriesCard'

export const metadata = {
  title: 'Series | Marvel Vault',
  description: 'Explore Marvel comic series across the multiverse.',
}

export default async function SeriesPage() {
  const series = await getAllSeries()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12 text-center">
        <h1 className="font-comic text-4xl md:text-5xl text-white tracking-wide">
          Comic <span className="text-marvel-red">Series</span>
        </h1>
        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
          From classic runs to modern multiverse sagas — browse every series
          in the vault.
        </p>
      </div>

      {series.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {series.map((s) => (
            <SeriesCard key={s.id} series={s} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">
          No series found yet. Check back soon!
        </p>
      )}
    </div>
  )
}