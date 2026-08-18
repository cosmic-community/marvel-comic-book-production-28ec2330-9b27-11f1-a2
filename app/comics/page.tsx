import { getComics } from '@/lib/cosmic'
import ComicCard from '@/components/ComicCard'

export const metadata = {
  title: 'Comics | Marvel Vault',
  description:
    'Browse the full collection of Marvel comics with issue details, covers, and creative teams.',
}

export default async function ComicsPage() {
  const comics = await getComics()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12 text-center">
        <h1 className="font-comic text-4xl md:text-5xl text-white tracking-wide">
          The <span className="text-marvel-red">Comics</span> Archive
        </h1>
        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
          Every issue, every era. Explore covers, creative teams, and synopses
          from across the Marvel Universe.
        </p>
      </div>

      {comics.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {comics.map((comic) => (
            <ComicCard key={comic.id} comic={comic} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">
          No comics found yet. Check back soon!
        </p>
      )}
    </div>
  )
}