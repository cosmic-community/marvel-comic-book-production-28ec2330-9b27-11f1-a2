import Link from 'next/link'
import { getFeaturedComics, getFeaturedSeries } from '@/lib/cosmic'
import HeroSection from '@/components/HeroSection'
import FeaturedComics from '@/components/FeaturedComics'
import FeaturedSeries from '@/components/FeaturedSeries'

export default async function HomePage() {
  const [comics, series] = await Promise.all([
    getFeaturedComics(4),
    getFeaturedSeries(3),
  ])

  const heroComic = comics[0]

  return (
    <div>
      <HeroSection featuredComic={heroComic} />
      <FeaturedComics comics={comics} />
      <FeaturedSeries series={series} />

      <section className="bg-marvel-dark border-y-4 border-marvel-red">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="font-comic text-3xl md:text-4xl text-white tracking-wide mb-4">
            Explore the <span className="text-marvel-red">Heroes & Villains</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8">
            From mighty Avengers to menacing masterminds — discover the powers,
            origins, and biographies of the Marvel Universe&apos;s most legendary
            characters.
          </p>
          <Link
            href="/characters"
            className="inline-block bg-marvel-red hover:bg-marvel-red-dark text-white font-bold uppercase tracking-wider px-8 py-4 rounded transition-colors shadow-lg"
          >
            Enter the Gallery
          </Link>
        </div>
      </section>
    </div>
  )
}