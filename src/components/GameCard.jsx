
import { Link } from 'react-router-dom'
import {
  addToLibrary,
  getLibrary,
  updateGameStatus,
} from '../services/libraryService'
import { useState } from 'react'

function GameCard({ game }) {
  const [libraryGame, setLibraryGame] = useState(() => {
    const library = getLibrary()

    return library.find(
      (item) => String(item.id) === String(game.id)
    ) || null
  })

  function handleAdd(status) {
    const updatedGame = addToLibrary(game, status)

    const savedGame = updatedGame.find(
      (item) => String(item.id) === String(game.id)
    )

    setLibraryGame(savedGame)
  }

  function handleStatusChange(event) {
    const newStatus = event.target.value

    const updatedLibrary = updateGameStatus(
      game.id,
      newStatus
    )

    const savedGame = updatedLibrary.find(
      (item) => String(item.id) === String(game.id)
    )

    setLibraryGame(savedGame)
  }

  return (
    <div className="group overflow-hidden rounded-xl border border-gray-700 bg-gray-800 transition hover:-translate-y-1 hover:border-gray-500">
      <Link
        to={`/games/${game.id}`}
        className="block"
      >
        <div className="aspect-video bg-gray-700">
          {game.image && (
            <img
              src={game.image}
              alt={game.title}
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
          )}
        </div>

        <div className="p-4">
          <h2 className="text-lg font-bold text-white">
            {game.title}
          </h2>

          {game.genre && (
            <p className="mt-2 text-sm text-gray-400">
              {game.genre}
            </p>
          )}
        </div>
      </Link>

      <div className="px-4 pb-4">
        {!libraryGame ? (
          <div className="flex gap-2">
            <button
              onClick={() => handleAdd('À jouer')}
              className="flex-1 rounded-lg bg-white px-3 py-2 text-sm font-semibold text-gray-900 transition hover:bg-gray-200"
            >
              + À jouer
            </button>

            <button
              onClick={() => handleAdd('Terminé')}
              className="rounded-lg border border-gray-600 px-3 py-2 text-sm font-semibold text-gray-300 transition hover:bg-gray-700"
            >
              ✓ Terminé
            </button>
          </div>
        ) : (
          <div>
            <label className="mb-2 block text-sm text-gray-400">
              Statut
            </label>

            <select
              value={libraryGame.status}
              onChange={handleStatusChange}
              className="w-full rounded-lg border border-gray-700 bg-gray-900 px-3 py-2 text-sm text-white outline-none focus:border-gray-500"
            >
              <option value="À jouer">🕐 À jouer</option>
              <option value="En cours">🎮 En cours</option>
              <option value="Terminé">✅ Terminé</option>
            </select>
          </div>
        )}
      </div>
    </div>
  )
}

export default GameCard

