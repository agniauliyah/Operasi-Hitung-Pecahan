
import { Link } from 'react-router-dom'

function MenuBelajar() {
  return (
    <div className="menu-page">
      <style>{`
        .menu-page {
          min-height: 100vh;
          padding-bottom: 60px;
          background: linear-gradient(135deg, #f6fcf7, #fff1f5);
        }

        .menu-navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 24px 8%;
          background: rgba(255,255,255,.85);
          border-bottom: 1px solid #e5f0e7;
        }

        .menu-navbar h2 {
          font-size: 28px;
          color: #57936a;
        }

        .menu-navbar a {
          color: #679474;
          font-weight: 800;
          text-decoration: none;
        }

        .menu-header {
          text-align: center;
          padding: 60px 20px 35px;
        }

        .menu-header > p:first-child {
          color: #d995b0;
          letter-spacing: 3px;
          font-size: 13px;
          font-weight: 900;
        }

        .menu-header h1 {
          color: #4c8059;
          font-size: clamp(30px, 5vw, 44px);
          margin: 15px 0;
        }

        .menu-header p:last-child {
          color: #879c8b;
          font-size: 16px;
        }

        .menu-grid {
          width: 88%;
          max-width: 1100px;
          margin: 20px auto;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
        }

        .menu-card {
          display: block;
          padding: 30px 25px;
          background: white;
          border: 2px solid #e5f0e7;
          border-radius: 25px;
          text-decoration: none;
          color: #66846c;
          box-shadow: 0 10px 30px rgba(91,139,102,.08);
          transition: .3s ease;
        }

        .menu-card:hover {
          transform: translateY(-7px);
          border-color: #a7d2ae;
          box-shadow: 0 15px 35px rgba(91,139,102,.13);
        }

        .menu-card span {
          font-size: 42px;
        }

        .menu-card h2 {
          color: #568363;
          font-size: 21px;
          margin: 18px 0 12px;
        }

        .menu-card p {
          line-height: 1.7;
          min-height: 75px;
          font-size: 14px;
        }

        .menu-card strong {
          display: inline-block;
          margin-top: 15px;
          color: #d18ca8;
        }

        .ai-menu-heading {
          text-align: center;
          margin: 65px 20px 15px;
          color: #568363;
        }

        .ai-menu-heading h1 {
          font-size: clamp(25px, 4vw, 36px);
        }

        .ai-menu-heading p {
          color: #879c8b;
          margin-top: 10px;
          line-height: 1.7;
        }

        @media(max-width: 800px) {
          .menu-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media(max-width: 550px) {
          .menu-navbar {
            padding: 20px 5%;
          }

          .menu-navbar h2 {
            font-size: 22px;
          }

          .menu-grid {
            grid-template-columns: 1fr;
          }

          .menu-header {
            padding-top: 40px;
          }
        }
      `}</style>

      <nav className="menu-navbar">
        <h2>FracSmart. 🌷</h2>
        <Link to="/home">← Beranda</Link>
      </nav>

      <section className="menu-header">
        <p>RUANG BELAJAR FRACSMART</p>
        <h1>Mau Belajar Apa Hari Ini? ✨</h1>
        <p>Pilih fitur belajar yang ingin kamu gunakan.</p>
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

        <Link to="/tanya-ai" className="menu-card">
          <span>🤖</span>
          <h2>Tanya AI</h2>
          <p>
            Diskusikan konsep pecahan dan pahami
            langkah penyelesaian bersama AI Tutor.
          </p>
          <strong>Mulai Bertanya →</strong>
        </Link>
      </section>

    </div>
  )
}

export default MenuBelajar
