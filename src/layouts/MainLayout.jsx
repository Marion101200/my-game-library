import { Link, Outlet } from 'react-router-dom'

function MainLayout() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="border-b border-gray-700 bg-gray-800">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="text-2xl font-bold">
            🎮 My Game Library
          </Link>

          <div className="flex gap-6">
            <Link
              to="/"
              className="text-gray-300 transition hover:text-white"
            >
              Accueil
            </Link>

            <Link
              to="/library"
              className="text-gray-300 transition hover:text-white"
            >
              Ma bibliothèque
            </Link>
          </div>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default MainLayout