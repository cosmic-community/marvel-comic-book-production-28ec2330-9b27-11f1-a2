// app/comics/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import {
  getComicBySlug,
  getComics,
  getMetafieldValue,
} from '@/lib/cosmic'
import CharacterCard from '@/components/CharacterCard'

export async function generateStaticParams() {
  const comics = await getComics()
  return comics.map((comic) => ({ slug: comic.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const comic = await getComicBySlug(slug)
  if (!comic) return { title: 'Comic Not Found | Marvel Vault' }
  return {
    title: `${comic.title} | Marvel Vault`,
    description:
      getMetafieldValue(comic.metadata?.synopsis) ||
      `Details for ${comic.title}`,
  }
}

export default async function ComicDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const comic = await getComicBySlug(slug)

  if (!comic) {
    notFound()
  }

  const coverUrl = comic.metadata?.cover_image?.imgix_url
  const issueNumber = getMetafieldValue(comic.metadata?.issue_number)
  const writer = getMetafieldValue(comic.metadata?.writer)
  const artist = getMetafieldValue(comic.metadata?.artist)
  const synopsis = getMetafieldValue(comic.metadata?.synopsis)
  const releaseDate = comic.metadata?.release_date
  const series = comic.metadata?.series
  const featuredCharacters = comic.metadata?.featured_characters || []

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid md:grid-cols-[350px_1fr] gap-10">
        <div>
          <div className="aspect-[2/3] bg-marvel-gray rounded-lg overflow-hidden shadow-2xl border-2 border-marvel-red/30">
            {coverUrl ? (
              <img
                src={`${coverUrl}?w=700&h=1050&fit=crop&auto=format,compress`}
                alt={comic.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-600 text-6xl">
                📚
              </div>
            )}
          </div>
        </div>

        <div>
          {series?.title && series?.slug && (
            <Link
              href={`/series/${series.slug}`}
              className="text-marvel-red text-sm font-semibold uppercase tracking-wider hover:underline"
            >
              {series.title}
            </Link>
          )}
          <h1 className="font-comic text-4xl md:text-5xl text-white tracking-wide mt-2">
            {comic.title}
          </h1>
          <div className="flex flex-wrap gap-3 mt-4">
            {issueNumber && (
              <span className="bg-marvel-red text-white text-sm font-bold px-3 py-1 rounded">
                Issue #{issueNumber}
              </span>
            )}
            {releaseDate && (
              <span className="bg-marvel-dark text-gray-300 text-sm px-3 py-1 rounded border border-marvel-gray">
                {new Date(releaseDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mt-8">
            {writer && (
              <div className="bg-marvel-gray rounded-lg p-4 border border-marvel-dark">
                <p className="text-gray-500 text-xs uppercase tracking-wider">
                  Writer
                </p>
                <p className="text-white font-semibold mt-1">{writer}</p>
              </div>
            )}
            {artist && (
              <div className="bg-marvel-gray rounded-lg p-4 border border-marvel-dark">
                <p className="text-gray-500 text-xs uppercase tracking-wider">
                  Artist
                </p>
                <p className="text-white font-semibold mt-1">{artist}</p>
              </div>
            )}
          </div>

          {synopsis && (
            <div className="mt-8">
              <h2 className="font-comic text-2xl text-white tracking-wide mb-3">
                Synopsis
              </h2>
              <p className="text-gray-300 leading-relaxed whitespace-pre-line">
                {synopsis}
              </p>
            </div>
          )}
        </div>
      </div>

      {featuredCharacters.length > 0 && (
        <div className="mt-16">
          <h2 className="font-comic text-3xl text-white tracking-wide mb-6">
            Featured <span className="text-marvel-red">Characters</span>
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredCharacters.map((character) => (
              <CharacterCard key={character.id} character={character} />
            ))}
          </div>
        </div>
      )}

      <div className="mt-16 text-center">
        <Link
          href="/comics"
          className="text-marvel-red font-semibold hover:underline uppercase tracking-wider text-sm"
        >
          ← Back to All Comics
        </Link>
      </div>
    </div>
  )
}