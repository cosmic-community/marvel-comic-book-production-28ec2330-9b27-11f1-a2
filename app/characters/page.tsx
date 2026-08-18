import { getCharacters } from '@/lib/cosmic'
import CharacterCard from '@/components/CharacterCard'

export const metadata = {
  title: 'Heroes & Villains | Marvel Vault',
  description:
    'Meet the heroes and villains of the Marvel Universe — powers, biographies, and affiliations.',
}

export default async function CharactersPage() {
  const characters = await getCharacters()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12 text-center">
        <h1 className="font-comic text-4xl md:text-5xl text-white tracking-wide">
          Heroes & <span className="text-marvel-red">Villains</span>
        </h1>
        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
          Powers. Origins. Allegiances. Explore the legends who define the
          Marvel Universe.
        </p>
      </div>

      {characters.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {characters.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">
          No characters found yet. Check back soon!
        </p>
      )}
    </div>
  )
}