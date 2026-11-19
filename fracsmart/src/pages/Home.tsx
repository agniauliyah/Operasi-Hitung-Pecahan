
import { Link } from 'react-router-dom'

function Home() {
  const nama = localStorage.getItem('namaSiswa') || 'Sobat Pecahan'

  return (
    <div className="home-page">
      <nav className="navbar">
        <h2>FracSmart. 🌷</h2>
      </nav>

      <section className="hero" id="beranda">
        <div className="hero-content">
          <p className="subtitle">
            BELAJAR MATEMATIKA JADI MENYENANGKAN
          </p>

          <h1>
            Halo, {nama}! 👋
            <br />
            Yuk, Belajar Pecahan!
          </h1>

          <p>
            Selamat datang di FracSmart. Kuasai operasi hitung
            pecahan melalui materi, contoh soal bertahap,
            dan latihan interaktif.
          </p>

          <Link to="/menu-belajar" className="btn-primary">
            Mulai Belajar →
          </Link>
        </div>

        <div className="fraction-illustration">
          <span>½</span>
          <span>+</span>
          <span>¼</span>
          <span>=</span>
          <span>¾</span>
        </div>
      </section>
    </div>
  )
}

export default Home
