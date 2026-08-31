
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getGameById } from '../services/gameService'
import {
  addToLibrary,
  getLibrary,
  removeFromLibrary,
  updateGameRating,
  updateGameStatus,
} from '../services/libraryService'

function GameDetails() {
  const { id } = useParams()

  const [game, setGame] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isInLibrary, setIsInLibrary] = useState(false)
  const [status, setStatus] = useState('À jouer')
  const [myRating, setMyRating] = useState(null)

  useEffect(() => {
    async function loadGame() {
      try {
        setLoading(true)
        setError(null)

        const data = await getGameById(id)
        setGame(data)

        const library = getLibrary()

        const libraryGame = library.find(
          (item) => String(item.id) === String(data.id)
        )

        if (libraryGame) {
          setIsInLibrary(true)
          setStatus(libraryGame.status)
          setMyRating(libraryGame.rating || null)
        } else {
          setIsInLibrary(false)
          setStatus('À jouer')
          setMyRating(null)
        }
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    loadGame()
  }, [id])

  function handleAdd(statusToAdd = 'À jouer') {
    const updatedLibrary = addToLibrary(game, statusToAdd)

    const libraryGame = updatedLibrary.find(
      (item) => String(item.id) === String(game.id)
    )

    setIsInLibrary(true)
    setStatus(libraryGame.status)
    setMyRating(libraryGame.rating)
  }

  function handleRemove() {
    removeFromLibrary(game.id)

    setIsInLibrary(false)
    setMyRating(null)
    setStatus('À jouer')
  }

  function handleStatusChange(event) {
    const newStatus = event.target.value

    updateGameStatus(game.id, newStatus)

    setStatus(newStatus)
  }

  function handleRating(rating) {
    if (!isInLibrary) {
      addToLibrary(game, 'À jouer')
      setIsInLibrary(true)
      setStatus('À jouer')
    }

    updateGameRating(game.id, rating)
    setMyRating(rating)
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
            {!isInLibrary ? (
              <>
                <button
                  onClick={() => handleAdd('À jouer')}
                  className="rounded-lg bg-white px-5 py-3 font-semibold text-gray-900 transition hover:bg-gray-200"
                >
                  + Ajouter à ma bibliothèque
                </button>

                <button
                  onClick={() => handleAdd('Terminé')}
                  className="rounded-lg border border-gray-600 px-5 py-3 font-semibold text-gray-300 transition hover:bg-gray-700"
                >
                  ✓ Terminé
                </button>
              </>
            ) : (
              <>
                <select
                  value={status}
                  onChange={handleStatusChange}
                  className="rounded-lg border border-gray-700 bg-gray-900 px-4 py-3 text-white outline-none"
                >
                  <option value="À jouer">🕐 À jouer</option>
                  <option value="En cours">🎮 En cours</option>
                  <option value="Terminé">✅ Terminé</option>
                </select>

                <button
                  onClick={handleRemove}
                  className="rounded-lg border border-red-500 px-5 py-3 font-semibold text-red-400 transition hover:bg-red-500 hover:text-white"
                >
                  Retirer de ma bibliothèque
                </button>
              </>
            )}
          </div>

          <div className="mt-8 rounded-xl border border-gray-700 bg-gray-900 p-5">
            <p className="text-sm text-gray-500">
              Note RAWG
            </p>

            <p className="mt-1 text-lg font-semibold text-white">
              ⭐ {game.rating || 'N/A'} / 5
            </p>

            <p className="mt-5 text-sm text-gray-500">
              Ma note
            </p>

            <div className="mt-2 flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => handleRating(star)}
                  className={`text-3xl transition hover:scale-110 ${
                    myRating >= star
                      ? 'text-yellow-400'
                      : 'text-gray-600'
                  }`}
                  title={`Noter ${star}/5`}
                >
                  ★
                </button>
              ))}
            </div>
          </div>

          {game.description_raw && (
            <p className="mt-6 max-w-4xl leading-7 text-gray-300">
              {game.description_raw}
            </p>
          )}

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-sm text-gray-500">
                Sortie
              </p>

              <p className="text-lg font-semibold text-white">
                {game.released || 'N/A'}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Genres
              </p>

              <p className="text-lg font-semibold text-white">
                {game.genres
                  ?.map((genre) => genre.name)
                  .join(', ') || 'N/A'}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Metacritic
              </p>

              <p className="text-lg font-semibold text-white">
                {game.metacritic || 'N/A'}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Plateformes
              </p>

              <p className="text-lg font-semibold text-white">
                {game.platforms
                  ?.map((platform) => platform.platform.name)
                  .join(', ') || 'N/A'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default GameDetails
