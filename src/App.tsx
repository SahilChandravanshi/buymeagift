import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from '@/context/ThemeContext'
import { LandingPage } from '@/pages/LandingPage'
import { BuilderPage } from '@/pages/BuilderPage'
import { GiftPage } from '@/pages/GiftPage'
import { EmbedPage } from '@/pages/EmbedPage'

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/builder" element={<BuilderPage />} />
          <Route path="/p" element={<GiftPage />} />
          <Route path="/embed" element={<EmbedPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}
