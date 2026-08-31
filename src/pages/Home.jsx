import { useEffect, useState } from 'react'
import { getGames } from '../services/gameService'
import GameCard from '../components/GameCard'

function Home() {
  const [games, setGames] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadGames() {
      try {
        const data = await getGames()
        setGames(data.results)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    loadGames()
  }, [])

  if (loading) {
    return (
      <p className="p-10 text-white">
        Chargement des jeux...
      </p>
    )
  }

  if (error) {
    return (
      <p className="p-10 text-red-500">
        {error}
      </p>
    )
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white">
          Jeux populaires 🎮
        </h1>

        <p className="mt-2 text-gray-400">
          Découvrez les jeux les plus populaires.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {games.slice(0, 8).map((game) => (
          <GameCard
            key={game.id}
            game={{
              title: game.name,
              image: game.background_image,
              genre: game.genres?.map((genre) => genre.name).join(', '),
            }}
          />
        ))}
      </div>
    </section>
  )
}

export default Home