
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  getLibrary,
  removeFromLibrary,
} from '../services/libraryService'

function Library() {
  const [library, setLibrary] = useState([])

  useEffect(() => {
    setLibrary(getLibrary())
  }, [])

  function handleRemove(id) {
    const updatedLibrary = removeFromLibrary(id)
    setLibrary(updatedLibrary)
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white">
          Ma bibliothèque 🎮
        </h1>

        <p className="mt-2 text-gray-400">
          Retrouvez tous les jeux de votre bibliothèque.
        </p>
      </div>

      {library.length === 0 ? (
        <div className="rounded-xl border border-gray-700 bg-gray-800 p-8 text-center">
          <p className="text-gray-400">
            Votre bibliothèque est vide pour le moment.
          </p>

          <Link
            to="/"
            className="mt-4 inline-block rounded-lg bg-white px-5 py-3 font-semibold text-gray-900 transition hover:bg-gray-200"
          >
            Découvrir des jeux
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {library.map((game) => (
            <div
              key={game.id}
              className="overflow-hidden rounded-xl border border-gray-700 bg-gray-800"
            >
              <Link
                to={`/games/${game.id}`}
                className="group block"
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

                  <p className="mt-3 text-sm text-gray-500">
                    Statut : {game.status}
                  </p>
                  <p className="mt-2 text-sm text-gray-400">
  Ma note :{' '}
  {game.rating
    ? '⭐'.repeat(game.rating)
    : 'Pas encore noté'}
</p>
                </div>
              </Link>

              <div className="px-4 pb-4">
                <button
                  onClick={() => handleRemove(game.id)}
                  className="w-full rounded-lg border border-red-500 px-4 py-2 text-sm font-semibold text-red-400 transition hover:bg-red-500 hover:text-white"
                >
                  Retirer de ma bibliothèque
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default Library