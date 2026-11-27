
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

      <div className="nama-decoration decor-one">½</div>
      <div className="nama-decoration decor-two">¼</div>
      <div className="nama-decoration decor-three">¾</div>

      <div className="nama-brand">FracSmart.</div>

      <div className="nama-hero">
        <div className="fraction-illustration">
          <div className="fraction-circle"></div>
          <span className="fraction-symbol">½</span>
        </div>

        <span className="nama-eyebrow">
          BELAJAR · EKSPLORASI · PAHAMI
        </span>

        <h1>Pecahan Jadi Lebih Mudah!</h1>

        <p>
          Belajar matematika dengan menyenangkan
          bersama AI Tutor berbasis RMT.
        </p>
      </div>

      <div className="nama-card">
        <h2>Selamat Datang! 🌷</h2>

        <p>Yuk, mulai perjalanan belajarmu.</p>

        <form onSubmit={(e) => {
          e.preventDefault()
          mulaiBelajar()
        }}>
          <label htmlFor="nama-siswa">Nama kamu</label>

          <input
            id="nama-siswa"
            type="text"
            placeholder="Masukkan nama kamu"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
          />

          <button type="submit">
            Mulai Belajar →
          </button>
        </form>
      </div>

      <div className="nama-features">
        <span>📚 Materi</span>
        <span>✏️ Latihan</span>
        <span>🤖 AI Tutor</span>
      </div>

    </div>
  )
}

export default Nama
