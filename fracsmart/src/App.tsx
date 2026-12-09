
import { HashRouter, Routes, Route } from 'react-router-dom'
import Nama from './pages/Nama'
import Home from './pages/Home'
import MenuBelajar from './pages/MenuBelajar'
import Materi from './pages/Materi'
import Contoh from './pages/Contoh'
import Latihan from './pages/Latihan'
import TanyaAI from './pages/TanyaAI'
import Pretest from './Pretest'
import Footer from './Footer'
import './App.css'

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Nama />} />
        <Route path="/home" element={<Home />} />
        <Route path="/menu-belajar" element={<MenuBelajar />} />
        <Route path="/materi" element={<Materi />} />
        <Route path="/contoh" element={<Contoh />} />
        <Route path="/latihan" element={<Latihan />} />
        <Route path="/tanya-ai" element={<TanyaAI />} />
        <Route path="/pretest" element={<Pretest />} />
      </Routes>
      <Footer />
    </HashRouter>
  )
}

export default App
