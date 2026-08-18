import Link from 'next/link'
import type { Character } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

function getAffiliationStyle(affiliation: string): string {
  const lower = affiliation.toLowerCase()
  if (lower.includes('villain'))
    return 'bg-red-900/60 text-red-300 border border-red-700'
  if (lower.includes('anti'))
    return 'bg-purple-900/60 text-purple-300 border border-purple-700'
  if (lower.includes('hero'))
    return 'bg-blue-900/60 text-blue-300 border border-blue-700'
  return 'bg-marvel-dark text-gray-300 border border-marvel-gray'
}

export default function CharacterCard({
  character,
}: {
  character: Character
}) {
  const photoUrl = character.metadata?.photo?.imgix_url
  const realName = getMetafieldValue(character.metadata?.real_name)
  const affiliation = getMetafieldValue(character.metadata?.affiliation)

  return (
    <Link
      href={`/characters/${character.slug}`}
      className="group block bg-marvel-gray rounded-lg overflow-hidden border-2 border-transparent hover:border-marvel-red transition-all shadow-lg hover:shadow-marvel-red/30"
    >
      <div className="relative aspect-square bg-marvel-dark overflow-hidden">
        {photoUrl ? (
          <img
            src={`${photoUrl}?w=500&h=500&fit=crop&auto=format,compress`}
            alt={character.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-600 text-5xl">
            🦸
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-comic text-lg text-white tracking-wide group-hover:text-marvel-red transition-colors line-clamp-1">
          {character.title}
        </h3>
        {realName && (
          <p className="text-gray-400 text-sm mt-1 line-clamp-1">
            {realName}
          </p>
        )}
        {affiliation && (
          <span
            className={`inline-block mt-3 text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded ${getAffiliationStyle(
              affiliation
            )}`}
          >
            {affiliation}
          </span>
        )}
      </div>
    </Link>
  )
}