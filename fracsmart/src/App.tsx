import { Capacitor } from '@capacitor/core'
import { BrowserRouter, HashRouter, Routes, Route } from 'react-router-dom'
import Nama from './pages/Nama'
import Home from './pages/Home'
import MenuBelajar from './pages/MenuBelajar'
import Materi from './pages/Materi'
import Contoh from './pages/Contoh'
import Latihan from './pages/Latihan'
import TanyaAI from './pages/TanyaAI'
import Footer from './Footer'
import './App.css'

function App() {
  const isNative = Capacitor.isNativePlatform()
  const Router = isNative ? HashRouter : BrowserRouter
  return (
    <Router basename={isNative ? '/' : '/Operasi-Hitung-Pecahan'}>
      <Routes>
        <Route path="/" element={<Nama />} />
        <Route path="/home" element={<Home />} />
        <Route path="/menu-belajar" element={<MenuBelajar />} />
        <Route path="/materi" element={<Materi />} />
        <Route path="/contoh" element={<Contoh />} />
        <Route path="/latihan" element={<Latihan />} />
        <Route path="/tanya-ai" element={<TanyaAI />} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App
