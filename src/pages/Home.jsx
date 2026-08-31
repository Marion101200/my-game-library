
import { useEffect, useState } from 'react'
import { getGames } from '../services/gameService'
import GameCard from '../components/GameCard'

function Home() {
  const [games, setGames] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadGames() {
      try {
        setLoading(true)
        setError(null)

        const data = await getGames(search)
        setGames(data.results)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    loadGames()
  }, [search])

  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white">
          Découvrez des jeux 🎮
        </h1>

        <p className="mt-2 text-gray-400">
          Recherchez parmi des milliers de jeux vidéo.
        </p>
      </div>

      <div className="mb-10">
        <input
          type="text"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Rechercher un jeu..."
          className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white outline-none placeholder:text-gray-500 focus:border-gray-500"
        />
      </div>

      {loading && (
        <p className="text-gray-400">
          Chargement des jeux...
        </p>
      )}

      {error && (
        <p className="text-red-500">
          {error}
        </p>
      )}

      {!loading && !error && games.length === 0 && (
        <p className="text-gray-400">
          Aucun jeu trouvé.
        </p>
      )}

      {!loading && !error && games.length > 0 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {games.map((game) => (
            <GameCard
              key={game.id}
              game={{
                id: game.id,
                title: game.name,
                image: game.background_image,
                genre: game.genres
                  ?.map((genre) => genre.name)
                  .join(', '),
                rawgRating: game.rating,
              }}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default Home
