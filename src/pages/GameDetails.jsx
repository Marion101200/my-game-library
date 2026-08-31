import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getGameById } from '../services/gameService'

function GameDetails() {
  const { id } = useParams()

  const [game, setGame] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadGame() {
      try {
        setLoading(true)
        setError(null)

        const data = await getGameById(id)
        setGame(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    loadGame()
  }, [id])

  if (loading) {
    return (
      <p className="p-10 text-gray-400">
        Chargement...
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
      <div className="overflow-hidden rounded-2xl border border-gray-700 bg-gray-800">
        {game.background_image && (
          <img
            src={game.background_image}
            alt={game.name}
            className="h-96 w-full object-cover"
          />
        )}

        <div className="p-8">
          <h1 className="text-4xl font-bold text-white">
            {game.name}
          </h1>

          {game.description_raw && (
            <p className="mt-6 max-w-4xl leading-7 text-gray-300">
              {game.description_raw}
            </p>
          )}

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-sm text-gray-500">Note</p>
              <p className="text-lg font-semibold text-white">
                ⭐ {game.rating || 'N/A'}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Sortie</p>
              <p className="text-lg font-semibold text-white">
                {game.released || 'N/A'}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Genres</p>
              <p className="text-lg font-semibold text-white">
                {game.genres
                  ?.map((genre) => genre.name)
                  .join(', ') || 'N/A'}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Metacritic</p>
              <p className="text-lg font-semibold text-white">
                {game.metacritic || 'N/A'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default GameDetails