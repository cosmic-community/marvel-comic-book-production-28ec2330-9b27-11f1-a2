// app/characters/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import {
  getCharacterBySlug,
  getCharacters,
  getComicsByCharacterId,
  getMetafieldValue,
  normalizeToArray,
} from '@/lib/cosmic'
import ComicCard from '@/components/ComicCard'

export async function generateStaticParams() {
  const characters = await getCharacters()
  return characters.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const character = await getCharacterBySlug(slug)
  if (!character) return { title: 'Character Not Found | Marvel Vault' }
  return {
    title: `${character.title} | Marvel Vault`,
    description:
      getMetafieldValue(character.metadata?.biography) ||
      `Profile for ${character.title}`,
  }
}

export default async function CharacterDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const character = await getCharacterBySlug(slug)

  if (!character) {
    notFound()
  }

  const comics = await getComicsByCharacterId(character.id)

  const photoUrl = character.metadata?.photo?.imgix_url
  const realName = getMetafieldValue(character.metadata?.real_name)
  const affiliation = getMetafieldValue(character.metadata?.affiliation)
  const biography = getMetafieldValue(character.metadata?.biography)
  const powers = normalizeToArray(character.metadata?.powers)

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid md:grid-cols-[320px_1fr] gap-10">
        <div>
          <div className="aspect-square bg-marvel-gray rounded-lg overflow-hidden shadow-2xl border-2 border-marvel-red/30">
            {photoUrl ? (
              <img
                src={`${photoUrl}?w=650&h=650&fit=crop&auto=format,compress`}
                alt={character.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-600 text-6xl">
                🦸
              </div>
            )}
          </div>
        </div>

        <div>
          <h1 className="font-comic text-4xl md:text-5xl text-white tracking-wide">
            {character.title}
          </h1>
          {realName && (
            <p className="text-gray-400 text-lg mt-2">{realName}</p>
          )}

          {affiliation && (
            <span className="inline-block mt-4 bg-marvel-red text-white text-sm font-bold uppercase tracking-wider px-3 py-1 rounded">
              {affiliation}
            </span>
          )}

          {powers.length > 0 && (
            <div className="mt-8">
              <h2 className="font-comic text-2xl text-white tracking-wide mb-3">
                Powers
              </h2>
              <div className="flex flex-wrap gap-2">
                {powers.map((power, index) => (
                  <span
                    key={index}
                    className="bg-marvel-gray border border-marvel-red/40 text-gray-200 text-sm px-3 py-1 rounded-full"
                  >
                    {power}
                  </span>
                ))}
              </div>
            </div>
          )}

          {biography && (
            <div className="mt-8">
              <h2 className="font-comic text-2xl text-white tracking-wide mb-3">
                Biography
              </h2>
              <p className="text-gray-300 leading-relaxed whitespace-pre-line">
                {biography}
              </p>
            </div>
          )}
        </div>
      </div>

      {comics.length > 0 && (
        <div className="mt-16">
          <h2 className="font-comic text-3xl text-white tracking-wide mb-6">
            Comic <span className="text-marvel-red">Appearances</span>
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {comics.map((comic) => (
              <ComicCard key={comic.id} comic={comic} />
            ))}
          </div>
        </div>
      )}

      <div className="mt-16 text-center">
        <Link
          href="/characters"
          className="text-marvel-red font-semibold hover:underline uppercase tracking-wider text-sm"
        >
          ← Back to All Characters
        </Link>
      </div>
    </div>
  )
}