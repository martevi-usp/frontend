import { useEffect, useLayoutEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { warmUpBackend } from './api/warmup'
import ArtworkPage from './pages/ArtworkPage'
import AtriumPage from './pages/AtriumPage'
import HomePage from './pages/HomePage'
import MuseumPage from './pages/MuseumPage'
import MuseumDirectoryPage from './pages/MuseumDirectoryPage'
import PuzzlePage from './pages/PuzzlePage'
import SearchPage from './pages/SearchPage'

// `key={providerId}` forces a fresh MuseumPage (and its default browse
// query) if two museum pages are ever linked directly, without going
// through the atrium in between — not reachable today, but cheap insurance.
function MuseumRoute() {
  const { providerId } = useParams<{ providerId: string }>()
  return <MuseumPage key={providerId} />
}

function ScrollToTop() {
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/atrio" element={<AtriumPage />} />
      <Route path="/busca" element={<SearchPage />} />
      <Route path="/museu/:providerId" element={<MuseumRoute />} />
      <Route path="/obra/:artworkId" element={<ArtworkPage />} />
      <Route path="/quebra-cabeca" element={<PuzzlePage />} />
      <Route path="/museus" element={<MuseumDirectoryPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

function App() {
  useEffect(() => {
    warmUpBackend()
  }, [])

  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
