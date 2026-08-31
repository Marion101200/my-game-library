function GameCard({ game }) {
  return (
    <article className="overflow-hidden rounded-xl border border-gray-700 bg-gray-800 transition hover:-translate-y-1 hover:border-gray-500">
      <div className="aspect-video bg-gray-700">
        {game.image && (
          <img
            src={game.image}
            alt={game.title}
            className="h-full w-full object-cover"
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
    </article>
  )
}

export default GameCard