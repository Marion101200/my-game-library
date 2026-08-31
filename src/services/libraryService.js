
const LIBRARY_KEY = 'my_game_library'

export function getLibrary() {
  const library = localStorage.getItem(LIBRARY_KEY)

  return library ? JSON.parse(library) : []
}

export function addToLibrary(game, status = 'À jouer') {
  const library = getLibrary()

  const alreadyExists = library.some(
    (item) => String(item.id) === String(game.id)
  )

  if (alreadyExists) {
    return library
  }

  const newGame = {
    id: game.id,
    title: game.title || game.name,
    image: game.image || game.background_image,
    genre:
      game.genre ||
      game.genres
        ?.map((genre) => genre.name)
        .join(', '),
    status: status,
    rating: null,
    favorite: false,
  }

  const updatedLibrary = [...library, newGame]

  localStorage.setItem(
    LIBRARY_KEY,
    JSON.stringify(updatedLibrary)
  )

  return updatedLibrary
}

export function removeFromLibrary(id) {
  const library = getLibrary()

  const updatedLibrary = library.filter(
    (game) => String(game.id) !== String(id)
  )

  localStorage.setItem(
    LIBRARY_KEY,
    JSON.stringify(updatedLibrary)
  )

  return updatedLibrary
}

export function updateGameStatus(id, status) {
  const library = getLibrary()

  const updatedLibrary = library.map((game) =>
    String(game.id) === String(id)
      ? { ...game, status }
      : game
  )

  localStorage.setItem(
    LIBRARY_KEY,
    JSON.stringify(updatedLibrary)
  )

  return updatedLibrary
}

export function updateGameRating(id, rating) {
  const library = getLibrary()

  const updatedLibrary = library.map((game) =>
    String(game.id) === String(id)
      ? { ...game, rating }
      : game
  )

  localStorage.setItem(
    LIBRARY_KEY,
    JSON.stringify(updatedLibrary)
  )

  return updatedLibrary
}
