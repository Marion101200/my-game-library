const API_URL = 'https://api.rawg.io/api'
const API_KEY = import.meta.env.VITE_RAWG_API_KEY

export async function getGames(search = '') {
  const params = new URLSearchParams({
    key: API_KEY,
    page_size: 8,
  })

  if (search) {
    params.append('search', search)
  }

  const response = await fetch(
    `${API_URL}/games?${params.toString()}`
  )

  if (!response.ok) {
    throw new Error('Impossible de récupérer les jeux')
  }

  return response.json()
}

export async function getGameById(id) {
  const response = await fetch(
    `${API_URL}/games/${id}?key=${API_KEY}`
  )

  if (!response.ok) {
    throw new Error('Impossible de récupérer les informations du jeu')
  }

  return response.json()
}