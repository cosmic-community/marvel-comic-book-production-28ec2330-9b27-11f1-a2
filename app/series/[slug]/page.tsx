// app/series/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import {
  getSeriesBySlug,
  getAllSeries,
  getComicsBySeriesId,
  getMetafieldValue,
} from '@/lib/cosmic'
import ComicCard from '@/components/ComicCard'

export async function generateStaticParams() {
  const series = await getAllSeries()
  return series.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const series = await getSeriesBySlug(slug)
  if (!series) return { title: 'Series Not Found | Marvel Vault' }
  return {
    title: `${series.title} | Marvel Vault`,
    description:
      getMetafieldValue(series.metadata?.description) ||
      `Details for ${series.title}`,
  }
}

export default async function SeriesDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const series = await getSeriesBySlug(slug)

  if (!series) {
    notFound()
  }

  const comics = await getComicsBySeriesId(series.id)

  const coverUrl = series.metadata?.cover_image?.imgix_url
  const universe = getMetafieldValue(series.metadata?.universe)
  const startYear = getMetafieldValue(series.metadata?.start_year)
  const description = getMetafieldValue(series.metadata?.description)

  return (
    <div>
      <div className="relative bg-marvel-black">
        {coverUrl && (
          <div className="absolute inset-0 opacity-25">
            <img
              src={`${coverUrl}?w=2000&h=900&fit=crop&auto=format,compress`}
              alt=""
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-marvel-black/40 via-marvel-black/80 to-marvel-black" />
          </div>
        )}
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="font-comic text-4xl md:text-6xl text-white tracking-wide">
            {series.title}
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            {universe && (
              <span className="bg-marvel-red text-white text-sm font-bold px-3 py-1 rounded">
                {universe}
              </span>
            )}
            {startYear && (
              <span className="bg-marvel-dark text-gray-300 text-sm px-3 py-1 rounded border border-marvel-gray">
                Since {startYear}
              </span>
            )}
          </div>
          {description && (
            <p className="text-gray-300 max-w-2xl mx-auto mt-6 leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-comic text-3xl text-white tracking-wide mb-8">
          Issues in this <span className="text-marvel-red">Series</span>
        </h2>
        {comics.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {comics.map((comic) => (
              <ComicCard key={comic.id} comic={comic} />
            ))}
          </div>
        ) : (
          <p className="text-gray-500">
            No comics found for this series yet.
          </p>
        )}

        <div className="mt-16 text-center">
          <Link
            href="/series"
            className="text-marvel-red font-semibold hover:underline uppercase tracking-wider text-sm"
          >
            ← Back to All Series
          </Link>
        </div>
      </div>
    </div>
  )
}