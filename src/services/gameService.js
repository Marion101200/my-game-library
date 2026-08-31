const API_URL = 'https://api.rawg.io/api'
const API_KEY = import.meta.env.VITE_RAWG_API_KEY

export async function getGames() {
  const response = await fetch(
    `${API_URL}/games?key=${API_KEY}`
  )

  if (!response.ok) {
    throw new Error('Impossible de récupérer les jeux')
  }

  return response.json()
}