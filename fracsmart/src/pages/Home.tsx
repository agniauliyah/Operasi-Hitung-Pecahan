
import { Link } from 'react-router-dom'

function Home() {
  const nama = localStorage.getItem('namaSiswa') || 'Sobat Pecahan'

  return (
    <div className="fs-home">
      <nav className="fs-navbar">
        <h2>FracSmart. 🌷</h2>
        <span className="fs-profile">👤 {nama}</span>
      </nav>

      <section className="fs-hero">
        <div className="fs-hero-content">
          <span className="fs-badge">
            ✨ YOUR MATH LEARNING COMPANION
          </span>

          <h1>Halo, {nama}! 👋</h1>

          <h2>Yuk, Belajar<br />Pecahan!</h2>

          <p>
            Matematika tidak harus sulit. Pahami konsep
            pecahan melalui materi menarik, contoh soal,
            latihan interaktif, dan AI Tutor berbasis RMT.
          </p>

          <Link to="/menu-belajar" className="fs-button">
            Mulai Belajar →
          </Link>
        </div>

        <div className="fs-visual">
          <span className="fs-visual-label">
            LET'S EXPLORE FRACTIONS
          </span>

          <div className="fs-equation">
            <div className="fs-fraction-item">
              <div className="fs-pie fs-half"></div>
              <strong>½</strong>
            </div>

            <b>+</b>

            <div className="fs-fraction-item">
              <div className="fs-pie fs-quarter"></div>
              <strong>¼</strong>
            </div>

            <b>=</b>

            <div className="fs-fraction-item">
              <div className="fs-pie fs-result"></div>
              <strong>¾</strong>
            </div>
          </div>

          <p>Understand Fractions, Make Math Easier!</p>
        </div>
      </section>

      <section className="fs-learning">
        <span className="fs-section-label">
          YOUR LEARNING JOURNEY
        </span>

        <h2>Eksplorasi Pembelajaran</h2>
        <p>Pilih kegiatan belajar yang kamu inginkan.</p>

        <div className="fs-grid">
          <Link to="/materi" className="fs-card">
            <span className="fs-icon green">📚</span>
            <h3>Materi Pembelajaran</h3>
            <p>Kenali dan pahami konsep operasi hitung pecahan.</p>
            <strong>Pelajari Materi →</strong>
          </Link>

          <Link to="/contoh" className="fs-card">
            <span className="fs-icon yellow">💡</span>
            <h3>Contoh Soal</h3>
            <p>Pelajari langkah penyelesaian soal pecahan.</p>
            <strong>Lihat Contoh →</strong>
          </Link>

          <Link to="/latihan" className="fs-card">
            <span className="fs-icon pink">✏️</span>
            <h3>Latihan Interaktif</h3>
            <p>Uji kemampuan dan tingkatkan pemahamanmu.</p>
            <strong>Mulai Latihan →</strong>
          </Link>

          <Link to="/tanya-ai" className="fs-card">
            <span className="fs-icon purple">🤖</span>
            <h3>AI Tutor</h3>
            <p>Diskusikan soal matematika dengan pendekatan RMT.</p>
            <strong>Tanya AI →</strong>
          </Link>
        </div>
      </section>

      <section className="fs-ai-banner">
        <span>🌷</span>
        <div>
          <h3>Belajar lebih seru bersama AI Tutor!</h3>
          <p>
            Temukan konsep, pahami pola, dan bangun
            pemahaman matematis bersama FracSmart.
          </p>
        </div>
        <Link to="/tanya-ai">Coba Sekarang →</Link>
      </section>
    </div>
  )
}

export default Home
