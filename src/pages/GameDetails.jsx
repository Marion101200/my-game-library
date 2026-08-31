import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getGameById } from '../services/gameService'
import {
  addToLibrary,
  getLibrary,
  removeFromLibrary,
  updateGameStatus,
} from '../services/libraryService'

function GameDetails() {
  const { id } = useParams()

  const [game, setGame] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isInLibrary, setIsInLibrary] = useState(false)
  const [status, setStatus] = useState('À jouer')

  useEffect(() => {
    async function loadGame() {
      try {
        setLoading(true)
        setError(null)

        const data = await getGameById(id)
        setGame(data)

        const library = getLibrary()

        const savedGame = library.find(
          (item) => String(item.id) === String(data.id)
        )

        if (savedGame) {
          setIsInLibrary(true)
          setStatus(savedGame.status)
        } else {
          setIsInLibrary(false)
          setStatus('À jouer')
        }
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    loadGame()
  }, [id])

  function handleAddToLibrary() {
    addToLibrary(game)
    setIsInLibrary(true)
    setStatus('À jouer')
  }

  function handleRemoveFromLibrary() {
    removeFromLibrary(game.id)
    setIsInLibrary(false)
    setStatus('À jouer')
  }

  function handleStatusChange(event) {
    const newStatus = event.target.value

    setStatus(newStatus)
    updateGameStatus(game.id, newStatus)
  }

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

          <div className="mt-6 flex flex-wrap gap-3">
            {isInLibrary ? (
              <button
                onClick={handleRemoveFromLibrary}
                className="rounded-lg border border-red-500 px-5 py-3 font-semibold text-red-400 transition hover:bg-red-500 hover:text-white"
              >
                Retirer de ma bibliothèque
              </button>
            ) : (
              <button
                onClick={handleAddToLibrary}
                className="rounded-lg bg-white px-5 py-3 font-semibold text-gray-900 transition hover:bg-gray-200"
              >
                + Ajouter à ma bibliothèque
              </button>
            )}
          </div>

          {isInLibrary && (
            <div className="mt-6">
              <label className="mb-2 block text-sm font-medium text-gray-400">
                Statut du jeu
              </label>

              <select
                value={status}
                onChange={handleStatusChange}
                className="rounded-lg border border-gray-700 bg-gray-900 px-4 py-3 text-white outline-none focus:border-gray-500"
              >
                <option value="À jouer">🕐 À jouer</option>
                <option value="En cours">🎮 En cours</option>
                <option value="Terminé">✅ Terminé</option>
              </select>
            </div>
          )}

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
