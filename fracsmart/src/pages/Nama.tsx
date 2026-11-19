
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Nama() {
  const [nama, setNama] = useState('')
  const navigate = useNavigate()

  const mulaiBelajar = () => {
    if (!nama.trim()) {
      alert('Silakan masukkan nama terlebih dahulu!')
      return
    }

    localStorage.setItem('namaSiswa', nama.trim())
    navigate('/home')
  }

  return (
    <div className="nama-page">
      <div className="nama-card">
        <h1>FracSmart.</h1>
        <p>Selamat Datang!</p>

        <label>Nama</label>
        <input
          type="text"
          placeholder="Masukkan nama kamu"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
        />

        <button onClick={mulaiBelajar}>
          Mulai Belajar →
        </button>
      </div>
    </div>
  )
}

export default Nama
