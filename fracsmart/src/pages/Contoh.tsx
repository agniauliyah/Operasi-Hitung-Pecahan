
import { Link } from 'react-router-dom'

const daftarContoh = [
  {
    nomor: '01',
    judul: 'Penjumlahan Pecahan',
    simbol: '+',
    soal: '1/2 + 1/4',
    langkah: [
      'Perhatikan penyebut kedua pecahan, yaitu 2 dan 4.',
      'Cari KPK dari 2 dan 4, yaitu 4.',
      'Ubah 1/2 menjadi 2/4.',
      'Jumlahkan pembilang: 2 + 1 = 3.',
      'Hasilnya adalah 3/4.'
    ],
    hasil: '3/4',
    penjelasan: 'Penyebut disamakan terlebih dahulu sebelum pembilang dijumlahkan.'
  },
  {
    nomor: '02',
    judul: 'Pengurangan Pecahan',
    simbol: '−',
    soal: '3/4 − 1/2',
    langkah: [
      'Perhatikan penyebut kedua pecahan, yaitu 4 dan 2.',
      'Cari KPK dari 4 dan 2, yaitu 4.',
      'Ubah 1/2 menjadi 2/4.',
      'Kurangkan pembilang: 3 − 2 = 1.',
      'Hasilnya adalah 1/4.'
    ],
    hasil: '1/4',
    penjelasan: 'Penyebut disamakan, kemudian pembilang dikurangkan.'
  },
  {
    nomor: '03',
    judul: 'Perkalian Pecahan',
    simbol: '×',
    soal: '2/3 × 3/4',
    langkah: [
      'Kalikan pembilang dengan pembilang: 2 × 3 = 6.',
      'Kalikan penyebut dengan penyebut: 3 × 4 = 12.',
      'Diperoleh hasil sementara 6/12.',
      'Sederhanakan 6/12 dengan membagi pembilang dan penyebut dengan 6.',
      'Hasilnya adalah 1/2.'
    ],
    hasil: '1/2',
    penjelasan: 'Perkalian pecahan dilakukan langsung antara pembilang dan penyebut.'
  },
  {
    nomor: '04',
    judul: 'Pembagian Pecahan',
    simbol: '÷',
    soal: '2/3 ÷ 4/5',
    langkah: [
      'Balik pecahan kedua, yaitu 4/5 menjadi 5/4.',
      'Ubah tanda pembagian menjadi perkalian.',
      'Hitung 2/3 × 5/4.',
      'Kalikan pembilang: 2 × 5 = 10 dan penyebut: 3 × 4 = 12.',
      'Sederhanakan 10/12 menjadi 5/6.'
    ],
    hasil: '5/6',
    penjelasan: 'Pembagian pecahan dilakukan dengan mengalikan pecahan pertama dengan kebalikan pecahan kedua.'
  }
]

function Contoh() {
  return (
    <main className="contoh-page">
      <style>{`
        .contoh-page {
          min-height: 100vh;
          padding-bottom: 70px;
          background: linear-gradient(135deg, #f6fcf7, #fff1f5);
          color: #456c50;
        }

        .contoh-page * {
          box-sizing: border-box;
        }

        .contoh-page .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 24px 8%;
          background: rgba(255,255,255,0.9);
          border-bottom: 1px solid #e5f0e7;
        }

        .contoh-page .navbar h2 {
          color: #57936a;
          font-size: 27px;
        }

        .contoh-page .navbar a {
          color: #679474;
          font-weight: 800;
          text-decoration: none;
        }

        .contoh-page .contoh-header {
          text-align: center;
          padding: 65px 20px 40px;
        }

        .contoh-page .subtitle {
          color: #d995b0;
          letter-spacing: 3px;
          font-size: 13px;
          font-weight: 900;
        }

        .contoh-page .contoh-header h1 {
          color: #4c8059;
          font-size: clamp(29px, 5vw, 43px);
          margin: 16px 0;
        }

        .contoh-page .contoh-header p:last-child {
          color: #879c8b;
          line-height: 1.8;
        }

        .contoh-page .contoh-grid {
          width: 88%;
          max-width: 1100px;
          margin: 15px auto 60px;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
        }

        .contoh-page .contoh-card {
          background: white;
          border: 2px solid #e5f0e7;
          border-radius: 23px;
          padding: 25px 20px;
          box-shadow: 0 10px 25px rgba(91,139,102,0.08);
          transition: 0.3s ease;
        }

        .contoh-page .contoh-card:nth-child(even) {
          border-color: #f1dce5;
        }

        .contoh-page .contoh-card:hover {
          transform: translateY(-6px);
        }

        .contoh-page .nomor {
          color: #d995b0;
          font-weight: 900;
        }

        .contoh-page .simbol {
          width: 55px;
          height: 55px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 17px 0;
          border-radius: 17px;
          background: #eaf6ec;
          color: #60916b;
          font-size: 30px;
          font-weight: 900;
        }

        .contoh-page .contoh-card:nth-child(even) .simbol {
          background: #fff0f5;
          color: #d18ca8;
        }

        .contoh-page .contoh-card h2 {
          font-size: 17px;
          color: #527c5d;
          margin-bottom: 12px;
        }

        .contoh-page .contoh-card p {
          color: #d18ca8;
          font-size: 20px;
          font-weight: 900;
        }

        .contoh-page .contoh-card a {
          display: inline-block;
          margin-top: 17px;
          color: #679474;
          font-weight: 900;
          font-size: 13px;
          text-decoration: none;
        }

        .contoh-page .detail-list {
          width: 88%;
          max-width: 900px;
          margin: auto;
        }

        .contoh-page .detail-card {
          padding: 35px;
          margin-bottom: 30px;
          background: white;
          border: 2px solid #e5f0e7;
          border-radius: 27px;
          box-shadow: 0 12px 30px rgba(91,139,102,0.08);
          scroll-margin-top: 25px;
        }

        .contoh-page .detail-card h2 {
          color: #4c8059;
          font-size: 25px;
          margin: 12px 0 20px;
        }

        .contoh-page .soal-rumus {
          padding: 25px;
          margin-bottom: 25px;
          border-radius: 20px;
          background: linear-gradient(120deg, #eaf6ec, #fff0f5);
          color: #568363;
          text-align: center;
          font-size: 32px;
          font-weight: 900;
        }

        .contoh-page .langkah-box {
          padding: 22px;
          border-radius: 19px;
          background: #f4faf5;
          border: 1px solid #e3eee5;
        }

        .contoh-page .langkah-box h3 {
          color: #568363;
          margin-bottom: 15px;
          font-size: 17px;
        }

        .contoh-page .langkah-box ol {
          padding-left: 22px;
        }

        .contoh-page .langkah-box li {
          color: #718a76;
          line-height: 2;
          font-size: 15px;
          padding-left: 5px;
        }

        .contoh-page .hasil-box {
          padding: 19px;
          margin-top: 20px;
          border-radius: 16px;
          background: #eaf6ec;
          color: #568363;
          font-weight: 900;
          text-align: center;
          font-size: 18px;
        }

        .contoh-page .penjelasan {
          margin-top: 15px;
          color: #879c8b;
          line-height: 1.8;
          font-size: 14px;
        }

        .contoh-page .kembali {
          display: inline-block;
          margin-top: 22px;
          color: #679474;
          font-weight: 900;
          text-decoration: none;
        }

        @media (max-width: 900px) {
          .contoh-page .contoh-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .contoh-page .navbar {
            padding: 20px 5%;
          }

          .contoh-page .navbar h2 {
            font-size: 22px;
          }

          .contoh-page .contoh-grid {
            grid-template-columns: 1fr;
            width: 90%;
          }

          .contoh-page .detail-list {
            width: 90%;
          }

          .contoh-page .detail-card {
            padding: 23px 18px;
          }

          .contoh-page .detail-card h2 {
            font-size: 21px;
          }
        }
      `}</style>

      <nav className="navbar">
        <h2>FracSmart. 🌷</h2>
        <Link to="/menu-belajar">← Menu Belajar</Link>
      </nav>

      <section className="contoh-header">
        <p className="subtitle">RUANG LATIH PEMAHAMAN</p>
        <h1>Contoh Soal Pecahan ✏️</h1>
        <p>
          Yuk, pahami cara menyelesaikan operasi hitung pecahan
          melalui contoh dan langkah-langkah berikut!
        </p>
      </section>

      <section className="contoh-grid">
        {daftarContoh.map((item) => (
          <article className="contoh-card" key={item.nomor}>
            <span className="nomor">{item.nomor}</span>
            <div className="simbol">{item.simbol}</div>
            <h2>{item.judul}</h2>
            <p>{item.soal}</p>
            <a href={`#contoh-${item.nomor}`}>
              Lihat Penyelesaian →
            </a>
          </article>
        ))}
      </section>

      <section className="detail-list">
        {daftarContoh.map((item) => (
          <article
            className="detail-card"
            id={`contoh-${item.nomor}`}
            key={item.nomor}
          >
            <p className="subtitle">CONTOH {item.nomor}</p>
            <h2>{item.simbol} {item.judul}</h2>

            <div className="soal-rumus">{item.soal}</div>

            <div className="langkah-box">
              <h3>📝 Langkah Penyelesaian</h3>
              <ol>
                {item.langkah.map((langkah, index) => (
                  <li key={index}>{langkah}</li>
                ))}
              </ol>
            </div>

            <div className="hasil-box">
              <span>✨ Hasil Akhir: {item.hasil}</span>
            </div>

            <p className="penjelasan">
              💡 {item.penjelasan}
            </p>

            <a href="#top" className="kembali">
              Kembali ke atas ↑
            </a>
          </article>
        ))}
      </section>
    </main>
  )
}

export default Contoh
