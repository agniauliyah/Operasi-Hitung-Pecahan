
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Materi from './pages/Materi'
import Contoh from './pages/Contoh'
import Latihan from './pages/Latihan'
import './App.css'

function App() {
  return (
    <BrowserRouter basename="/Operasi-Hitung-Pecahan">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/materi" element={<Materi />} />
        <Route path="/contoh" element={<Contoh />} />
        <Route path="/latihan" element={<Latihan />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
