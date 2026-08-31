import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import Library from './pages/Library'
import GameDetails from './pages/GameDetails'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/library" element={<Library />} />
          <Route path="/games/:id" element={<GameDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App