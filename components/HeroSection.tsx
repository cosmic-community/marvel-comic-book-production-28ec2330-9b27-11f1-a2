import Link from 'next/link'
import type { Comic } from '@/types'

interface HeroSectionProps {
  featuredComic?: Comic
}

export default function HeroSection({ featuredComic }: HeroSectionProps) {
  const backdropUrl = featuredComic?.metadata?.cover_image?.imgix_url

  return (
    <section className="relative overflow-hidden bg-marvel-black">
      {backdropUrl && (
        <div className="absolute inset-0 opacity-20">
          <img
            src={`${backdropUrl}?w=2000&h=1200&fit=crop&auto=format,compress`}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-marvel-black/60 via-marvel-black/80 to-marvel-black" />
        </div>
      )}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36 text-center">
        <h1 className="font-comic text-5xl sm:text-6xl md:text-8xl text-white tracking-wide leading-tight drop-shadow-[0_4px_0_rgba(237,29,36,1)]">
          UNLEASH THE <span className="text-marvel-red">MULTIVERSE</span>
        </h1>
        <p className="mt-6 text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
          Dive into legendary comics, iconic series, and the heroes &
          villains that shaped the Marvel Universe.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/comics"
            className="bg-marvel-red hover:bg-marvel-red-dark text-white font-bold uppercase tracking-wider px-8 py-4 rounded transition-colors shadow-lg"
          >
            Browse Comics
          </Link>
          <Link
            href="/characters"
            className="border-2 border-white hover:border-marvel-red hover:text-marvel-red text-white font-bold uppercase tracking-wider px-8 py-4 rounded transition-colors"
          >
            Meet the Heroes
          </Link>
        </div>
      </div>
    </section>
  )
}