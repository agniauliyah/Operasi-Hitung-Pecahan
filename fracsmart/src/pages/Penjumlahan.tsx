
import { Link } from 'react-router-dom'

function Penjumlahan() {
  return (
    <main className="materi-page">
      <nav className="navbar">
        <h2>FracSmart.</h2>
        <Link to="/materi">← Kembali ke Materi</Link>
      </nav>

      <section className="materi-header">
        <p className="subtitle">MATERI 01</p>
        <h1>Penjumlahan Pecahan</h1>
        <p>
          Yuk, pahami cara menjumlahkan dua pecahan
          dengan langkah yang mudah!
        </p>
      </section>

      <section className="materi-detail">
        <article className="materi-card">
          <h2>📖 Apa Itu Penjumlahan Pecahan?</h2>
          <p>
            Penjumlahan pecahan adalah operasi matematika
            untuk menggabungkan dua atau lebih nilai pecahan.
          </p>
        </article>

        <article className="materi-card">
          <h2>1. Penyebut Sama</h2>
          <p>
            Jika penyebutnya sama, jumlahkan pembilangnya
            dan pertahankan penyebutnya.
          </p>
          <div className="contoh-rumus">
            1/5 + 2/5 = 3/5
          </div>
        </article>

        <article className="materi-card">
          <h2>2. Penyebut Berbeda</h2>
          <p>
            Jika penyebut berbeda, samakan penyebut terlebih
            dahulu menggunakan KPK.
          </p>
          <div className="contoh-rumus">
            1/2 + 1/4
            <br />
            = 2/4 + 1/4
            <br />
            = 3/4
          </div>
        </article>

        <article className="materi-card">
          <h2>💡 Hal yang Perlu Diingat</h2>
          <ul>
            <li>Perhatikan pembilang dan penyebut.</li>
            <li>Samakan penyebut jika nilainya berbeda.</li>
            <li>Sederhanakan hasil jika memungkinkan.</li>
          </ul>
        </article>

        <Link to="/materi" className="btn-primary">
          Kembali ke Daftar Materi
        </Link>
      </section>
    </main>
  )
}

export default Penjumlahan
