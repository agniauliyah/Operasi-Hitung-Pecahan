
import { Link } from 'react-router-dom'

const daftarMateri = [
  {
    nomor: '01',
    judul: 'Penjumlahan Pecahan',
    simbol: '+',
    deskripsi: 'Menggabungkan dua pecahan atau lebih.',
    konsep: 'Penjumlahan pecahan adalah operasi untuk menjumlahkan dua atau lebih bilangan pecahan.',
    aturan: [
      'Jika penyebut sama, jumlahkan pembilangnya.',
      'Jika penyebut berbeda, samakan penyebut menggunakan KPK.',
      'Sederhanakan hasil jika memungkinkan.'
    ],
    contoh: '1/2 + 1/4',
    langkah: [
      'Cari KPK dari 2 dan 4, yaitu 4.',
      'Ubah 1/2 menjadi 2/4.',
      'Jumlahkan 2/4 + 1/4.',
      'Hasilnya adalah 3/4.'
    ],
    hasil: '3/4'
  },
  {
    nomor: '02',
    judul: 'Pengurangan Pecahan',
    simbol: '−',
    deskripsi: 'Mengurangi nilai suatu pecahan dengan pecahan lainnya.',
    konsep: 'Pengurangan pecahan adalah operasi untuk menentukan selisih antara dua bilangan pecahan.',
    aturan: [
      'Jika penyebut sama, kurangkan pembilangnya.',
      'Jika penyebut berbeda, samakan penyebut menggunakan KPK.',
      'Sederhanakan hasil jika memungkinkan.'
    ],
    contoh: '3/4 − 1/2',
    langkah: [
      'Cari KPK dari 4 dan 2, yaitu 4.',
      'Ubah 1/2 menjadi 2/4.',
      'Kurangkan 3/4 − 2/4.',
      'Hasilnya adalah 1/4.'
    ],
    hasil: '1/4'
  },
  {
    nomor: '03',
    judul: 'Perkalian Pecahan',
    simbol: '×',
    deskripsi: 'Mengalikan pembilang dan penyebut.',
    konsep: 'Perkalian pecahan dilakukan dengan mengalikan pembilang dengan pembilang dan penyebut dengan penyebut.',
    aturan: [
      'Kalikan pembilang dengan pembilang.',
      'Kalikan penyebut dengan penyebut.',
      'Sederhanakan hasil perkalian jika memungkinkan.'
    ],
    contoh: '2/3 × 3/4',
    langkah: [
      'Kalikan pembilang: 2 × 3 = 6.',
      'Kalikan penyebut: 3 × 4 = 12.',
      'Hasil sementara adalah 6/12.',
      'Sederhanakan menjadi 1/2.'
    ],
    hasil: '1/2'
  },
  {
    nomor: '04',
    judul: 'Pembagian Pecahan',
    simbol: '÷',
    deskripsi: 'Membagi pecahan menggunakan kebalikan pecahan kedua.',
    konsep: 'Pembagian pecahan dilakukan dengan mengubah operasi pembagian menjadi perkalian menggunakan kebalikan pecahan pembagi.',
    aturan: [
      'Balik posisi pembilang dan penyebut pecahan kedua.',
      'Ubah tanda pembagian menjadi perkalian.',
      'Kalikan kedua pecahan.',
      'Sederhanakan hasilnya.'
    ],
    contoh: '2/3 ÷ 4/5',
    langkah: [
      'Balik pecahan kedua menjadi 5/4.',
      'Ubah pembagian menjadi perkalian.',
      'Hitung 2/3 × 5/4.',
      'Hasilnya 10/12 atau disederhanakan menjadi 5/6.'
    ],
    hasil: '5/6'
  }
]

function Materi() {
  return (
    <main className="materi-page">
      <nav className="navbar">
        <h2>FracSmart.</h2>
        <Link to="/">← Beranda</Link>
      </nav>

      <section className="materi-header">
        <p className="subtitle">RUANG BELAJAR FRACSMART</p>
        <h1>Materi Operasi Hitung Pecahan</h1>
        <p>
          Pelajari empat operasi hitung pecahan dengan
          penjelasan dan contoh soal secara bertahap.
        </p>
      </section>

      <section className="materi-grid">
        {daftarMateri.map((materi) => (
          <article className="materi-card" key={materi.nomor}>
            <span className="materi-nomor">{materi.nomor}</span>
            <div className="materi-simbol">{materi.simbol}</div>
            <h2>{materi.judul}</h2>
            <p>{materi.deskripsi}</p>
            <a href={`#materi-${materi.nomor}`} className="materi-action">
              Pelajari Materi →
            </a>
          </article>
        ))}
      </section>

      <section className="materi-detail-list">
        {daftarMateri.map((materi) => (
          <article
            className="materi-detail"
            id={`materi-${materi.nomor}`}
            key={materi.nomor}
          >
            <p className="subtitle">MATERI {materi.nomor}</p>
            <h2>{materi.simbol} {materi.judul}</h2>

            <div className="materi-box">
              <h3>📖 Pengertian</h3>
              <p>{materi.konsep}</p>
            </div>

            <div className="materi-box">
              <h3>📝 Aturan Operasi</h3>
              <ol>
                {materi.aturan.map((aturan, index) => (
                  <li key={index}>{aturan}</li>
                ))}
              </ol>
            </div>

            <div className="materi-box">
              <h3>💡 Contoh Soal</h3>
              <div className="contoh-rumus">{materi.contoh}</div>

              <h3>Langkah Penyelesaian</h3>
              <ol>
                {materi.langkah.map((langkah, index) => (
                  <li key={index}>{langkah}</li>
                ))}
              </ol>

              <p className="hasil-materi">
                Jadi, hasilnya adalah {materi.hasil}.
              </p>
            </div>

            <a href="#top" className="materi-action">
              Kembali ke Daftar Materi ↑
            </a>
          </article>
        ))}
      </section>
    </main>
  )
}

export default Materi
