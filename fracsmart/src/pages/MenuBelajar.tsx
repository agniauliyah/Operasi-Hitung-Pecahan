
import { Link } from 'react-router-dom'

function MenuBelajar() {
  return (
    <div className="menu-page">
      <nav className="navbar">
        <h2>FracSmart. 🌷</h2>
        <Link to="/home">← Beranda</Link>
      </nav>

      <section className="menu-header">
        <p>RUANG BELAJAR FRACSMART</p>
        <h1>Mau Belajar Apa Hari Ini? ✨</h1>
        <p>
          Pilih fitur belajar yang ingin kamu gunakan.
        </p>
      </section>

      <section className="menu-grid">
        <Link to="/materi" className="menu-card">
          <span>📚</span>
          <h2>Materi Terstruktur</h2>
          <p>
            Pelajari penjumlahan, pengurangan,
            perkalian, dan pembagian pecahan.
          </p>
          <strong>Pelajari Materi →</strong>
        </Link>

        <Link to="/contoh" className="menu-card">
          <span>✏️</span>
          <h2>Contoh Bertahap</h2>
          <p>
            Pahami contoh soal dan penyelesaiannya
            langkah demi langkah.
          </p>
          <strong>Lihat Contoh →</strong>
        </Link>

        <Link to="/latihan" className="menu-card">
          <span>🎯</span>
          <h2>Latihan Interaktif</h2>
          <p>
            Kerjakan 5 soal pecahan dan lihat
            hasil nilaimu.
          </p>
          <strong>Mulai Latihan →</strong>
        </Link>
      </section>
    </div>
  )
}

export default MenuBelajar
