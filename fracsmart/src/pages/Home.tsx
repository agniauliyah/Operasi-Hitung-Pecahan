
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="home-page">
      <nav className="navbar">
        <h2>FracSmart.</h2>
        <div>
          <a href="#beranda">Beranda</a>
          <a href="#fitur">Fitur Belajar</a>
          <a href="#tentang">Tentang</a>
        </div>
      </nav>

      <section className="hero" id="beranda">
        <div className="hero-content">
          <p className="subtitle">BELAJAR MATEMATIKA JADI MENYENANGKAN</p>
          <h1>Belajar Pecahan Jadi Lebih Mudah!</h1>
          <p>
            Kuasai operasi hitung pecahan melalui materi,
            contoh soal bertahap, dan latihan interaktif.
          </p>
          <Link to="/materi" className="btn-primary">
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

      <section className="features" id="fitur">
        <h2>Jelajahi Fitur FracSmart!</h2>
        <p className="feature-description">
          Pilih cara belajar yang ingin kamu gunakan.
        </p>

        <div className="feature-list">
          <Link to="/materi" className="feature-card">
            <div className="feature-icon">📚</div>
            <h3>Materi Terstruktur</h3>
            <p>
              Pelajari penjumlahan, pengurangan,
              perkalian, dan pembagian pecahan.
            </p>
            <span>Pelajari Materi →</span>
          </Link>

          <Link to="/contoh" className="feature-card">
            <div className="feature-icon">✏️</div>
            <h3>Contoh Bertahap</h3>
            <p>
              Pahami contoh soal dan cara penyelesaian
              langkah demi langkah.
            </p>
            <span>Lihat Contoh →</span>
          </Link>

          <Link to="/latihan" className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Latihan Interaktif</h3>
            <p>
              Kerjakan minimal 5 soal setiap materi
              dan lihat hasil nilaimu.
            </p>
            <span>Mulai Latihan →</span>
          </Link>
        </div>
      </section>

      <section className="features" id="tentang">
        <h2>Tentang FracSmart</h2>
        <p>
          FracSmart merupakan aplikasi pembelajaran
          matematika untuk membantu siswa kelas VIII SMP
          memahami operasi hitung pecahan dengan lebih mudah.
        </p>
      </section>

      <footer>
        <p>FracSmart — Understand Fractions, Make Math Easier!</p>
      </footer>
    </div>
  )
}

export default Home
