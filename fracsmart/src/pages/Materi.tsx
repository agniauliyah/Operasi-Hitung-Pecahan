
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
    <main className="materi-page" id="top">
      <style>{`
        .materi-page {
          min-height: 100vh;
          padding-bottom: 60px;
          background: linear-gradient(135deg, #f6fcf7, #fff1f5);
          color: #456c50;
        }

        .materi-page * {
          box-sizing: border-box;
        }

        .materi-page .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 24px 8%;
          background: rgba(255,255,255,0.88);
          border-bottom: 1px solid #e5f0e7;
        }

        .materi-page .navbar h2 {
          font-size: 28px;
          color: #57936a;
        }

        .materi-page .navbar a {
          color: #679474;
          font-weight: 800;
        }

        .materi-page .materi-header {
          text-align: center;
          padding: 60px 20px 35px;
          animation: materiMasuk 0.8s ease;
        }

        .materi-page .subtitle {
          color: #d995b0;
          letter-spacing: 3px;
          font-size: 13px;
          font-weight: 900;
        }

        .materi-page .materi-header h1 {
          font-size: clamp(30px, 5vw, 44px);
          color: #4c8059;
          margin: 15px 0;
        }

        .materi-page .materi-header > p:last-child {
          color: #879c8b;
          line-height: 1.8;
        }

        .materi-page .materi-grid {
          width: 88%;
          max-width: 1200px;
          margin: 20px auto 65px;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        .materi-page .materi-card {
          position: relative;
          padding: 28px 22px;
          min-height: 265px;
          border-radius: 25px;
          background: rgba(255,255,255,0.94);
          border: 2px solid #e5f0e7;
          box-shadow: 0 12px 30px rgba(91,139,102,0.08);
          transition: 0.3s ease;
          animation: materiMasuk 0.8s ease both;
        }

        .materi-page .materi-card:nth-child(even) {
          border-color: #f1dce5;
        }

        .materi-page .materi-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 16px 35px rgba(91,139,102,0.14);
        }

        .materi-page .materi-nomor {
          color: #d995b0;
          font-weight: 900;
          font-size: 14px;
        }

        .materi-page .materi-simbol {
          width: 58px;
          height: 58px;
          margin: 18px 0;
          display: flex;
          justify-content: center;
          align-items: center;
          border-radius: 18px;
          background: #eaf6ec;
          color: #60916b;
          font-size: 32px;
          font-weight: 900;
        }

        .materi-page .materi-card:nth-child(even) .materi-simbol {
          background: #fff0f5;
          color: #d18ca8;
        }

        .materi-page .materi-card h2 {
          color: #527c5d;
          font-size: 19px;
          margin-bottom: 10px;
        }

        .materi-page .materi-card p {
          color: #879c8b;
          font-size: 14px;
          line-height: 1.7;
          min-height: 48px;
        }

        .materi-page .materi-action {
          display: inline-block;
          margin-top: 18px;
          color: #679474;
          font-weight: 900;
          font-size: 14px;
          transition: 0.2s ease;
        }

        .materi-page .materi-action:hover {
          color: #d18ca8;
          transform: translateX(3px);
        }

        .materi-page .materi-detail-list {
          width: 88%;
          max-width: 950px;
          margin: auto;
        }

        .materi-page .materi-detail {
          scroll-margin-top: 25px;
          padding: 38px;
          margin-bottom: 35px;
          border-radius: 28px;
          background: rgba(255,255,255,0.95);
          border: 2px solid #e5f0e7;
          box-shadow: 0 12px 30px rgba(91,139,102,0.08);
          animation: materiMasuk 0.8s ease;
        }

        .materi-page .materi-detail h2 {
          color: #4c8059;
          font-size: 28px;
          margin: 12px 0 25px;
        }

        .materi-page .materi-box {
          padding: 23px;
          margin-bottom: 18px;
          border-radius: 20px;
          background: #f4faf5;
          border: 1px solid #e3eee5;
        }

        .materi-page .materi-box:nth-of-type(even) {
          background: #fff6f8;
          border-color: #f2e2e8;
        }

        .materi-page .materi-box h3 {
          color: #568363;
          font-size: 17px;
          margin-bottom: 12px;
        }

        .materi-page .materi-box p,
        .materi-page .materi-box li {
          color: #718a76;
          line-height: 1.9;
          font-size: 15px;
        }

        .materi-page .materi-box ol {
          padding-left: 23px;
        }

        .materi-page .contoh-rumus {
          text-align: center;
          padding: 20px;
          margin: 15px 0 22px;
          border-radius: 17px;
          background: linear-gradient(120deg, #eaf6ec, #fff0f5);
          color: #568363;
          font-size: 30px;
          font-weight: 900;
        }

        .materi-page .hasil-materi {
          margin-top: 18px;
          padding: 15px;
          border-radius: 14px;
          background: #eaf6ec;
          color: #568363 !important;
          font-weight: 900;
        }

        @keyframes materiMasuk {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 900px) {
          .materi-page .materi-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .materi-page .navbar {
            padding: 20px 5%;
          }

          .materi-page .navbar h2 {
            font-size: 22px;
          }

          .materi-page .materi-grid {
            grid-template-columns: 1fr;
            width: 90%;
          }

          .materi-page .materi-detail-list {
            width: 90%;
          }

          .materi-page .materi-detail {
            padding: 24px 18px;
          }

          .materi-page .materi-detail h2 {
            font-size: 23px;
          }
        }
      `}</style>

      <nav className="navbar">
        <h2>FracSmart. 🌷</h2>
        <Link to="/menu-belajar">← Menu Belajar</Link>
      </nav>

      <section className="materi-header">
        <p className="subtitle">RUANG BELAJAR FRACSMART</p>
        <h1>Materi Operasi Hitung Pecahan 📚</h1>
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
