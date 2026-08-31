function Library() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <div className="mb-8">
        <h1 className="text-4xl font-bold">Ma bibliothèque 🎮</h1>

        <p className="mt-2 text-gray-400">
          Retrouvez tous les jeux de votre bibliothèque.
        </p>
      </div>

      <div className="rounded-xl border border-gray-700 bg-gray-800 p-8 text-center">
        <p className="text-gray-400">
          Votre bibliothèque est vide pour le moment.
        </p>
      </div>
    </section>
  )
}

export default Library