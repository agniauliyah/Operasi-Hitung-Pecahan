
import { Link } from 'react-router-dom'

const contoh = [
  {
    judul: 'Penjumlahan Pecahan',
    soal: '1/2 + 1/4',
    langkah: [
      'Cari KPK dari 2 dan 4, yaitu 4.',
      'Ubah 1/2 menjadi 2/4.',
      'Jumlahkan 2/4 + 1/4 = 3/4.'
    ],
    hasil: '3/4'
  },
  {
    judul: 'Pengurangan Pecahan',
    soal: '3/4 - 1/2',
    langkah: [
      'Samakan penyebut menjadi 4.',
      'Ubah 1/2 menjadi 2/4.',
      'Kurangkan 3/4 - 2/4 = 1/4.'
    ],
    hasil: '1/4'
  },
  {
    judul: 'Perkalian Pecahan',
    soal: '2/3 × 3/4',
    langkah: [
      'Kalikan pembilang: 2 × 3 = 6.',
      'Kalikan penyebut: 3 × 4 = 12.',
      'Sederhanakan 6/12 menjadi 1/2.'
    ],
    hasil: '1/2'
  },
  {
    judul: 'Pembagian Pecahan',
    soal: '2/3 ÷ 4/5',
    langkah: [
      'Balik pecahan kedua menjadi 5/4.',
      'Ubah pembagian menjadi perkalian.',
      'Hitung 2/3 × 5/4 = 10/12.',
      'Sederhanakan menjadi 5/6.'
    ],
    hasil: '5/6'
  }
]

function Contoh() {
  return (
    <main className="materi-page">
      <nav className="navbar">
        <h2>FracSmart.</h2>
        <Link to="/">← Beranda</Link>
      </nav>

      <section className="materi-header">
        <p className="subtitle">BELAJAR LANGKAH DEMI LANGKAH</p>
        <h1>Contoh Soal Pecahan</h1>
        <p>
          Pelajari cara menyelesaikan soal dari awal
          sampai mendapatkan hasil akhir.
        </p>
      </section>

      <section className="materi-detail-list">
        {contoh.map((item, index) => (
          <article className="materi-detail" key={item.judul}>
            <p className="subtitle">CONTOH 0{index + 1}</p>
            <h2>{item.judul}</h2>

            <div className="materi-box">
              <h3>Soal</h3>
              <div className="contoh-rumus">{item.soal}</div>
            </div>

            <div className="materi-box">
              <h3>Langkah Penyelesaian</h3>
              <ol>
                {item.langkah.map((langkah, i) => (
                  <li key={i}>{langkah}</li>
                ))}
              </ol>
            </div>

            <p className="hasil-materi">
              Jawaban akhir: {item.hasil}
            </p>
          </article>
        ))}
      </section>

      <div style={{ textAlign: 'center' }}>
        <Link to="/latihan" className="btn-primary">
          Coba Latihan Soal →
        </Link>
      </div>
    </main>
  )
}

export default Contoh
