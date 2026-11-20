
import { useState } from 'react'
import { Link } from 'react-router-dom'

type Question = {
  topic: string
  question: string
  options: string[]
  answer: string
  explanation: string
}

const questions: Question[] = [
  { topic: 'Penjumlahan', question: '1/2 + 1/2 = ...', options: ['1/2', '1', '2', '1/4'], answer: '1', explanation: 'Penyebut sama, jumlahkan pembilang: 1/2 + 1/2 = 2/2 = 1.' },
  { topic: 'Penjumlahan', question: '1/3 + 1/3 = ...', options: ['2/3', '1/6', '2/6', '1'], answer: '2/3', explanation: 'Jumlahkan pembilang: 1 + 1 = 2. Hasilnya 2/3.' },
  { topic: 'Penjumlahan', question: '1/2 + 1/4 = ...', options: ['2/6', '3/4', '1/4', '2/4'], answer: '3/4', explanation: 'Ubah 1/2 menjadi 2/4, lalu 2/4 + 1/4 = 3/4.' },
  { topic: 'Penjumlahan', question: '2/5 + 1/5 = ...', options: ['3/10', '1/5', '3/5', '2/5'], answer: '3/5', explanation: 'Jumlahkan pembilang: 2 + 1 = 3. Hasilnya 3/5.' },
  { topic: 'Penjumlahan', question: '1/3 + 1/6 = ...', options: ['2/9', '1/2', '2/6', '1/3'], answer: '1/2', explanation: 'Ubah 1/3 menjadi 2/6. Jadi 3/6 = 1/2.' },

  { topic: 'Pengurangan', question: '3/4 - 1/4 = ...', options: ['2/4', '4/4', '1/4', '2/8'], answer: '2/4', explanation: 'Kurangkan pembilang: 3 - 1 = 2. Hasilnya 2/4 atau 1/2.' },
  { topic: 'Pengurangan', question: '5/6 - 2/6 = ...', options: ['3/6', '7/6', '3/12', '2/6'], answer: '3/6', explanation: '5/6 - 2/6 = 3/6 atau 1/2.' },
  { topic: 'Pengurangan', question: '3/4 - 1/2 = ...', options: ['1/4', '2/4', '1/2', '3/2'], answer: '1/4', explanation: 'Ubah 1/2 menjadi 2/4. Jadi 3/4 - 2/4 = 1/4.' },
  { topic: 'Pengurangan', question: '4/5 - 1/5 = ...', options: ['3/5', '5/5', '3/10', '2/5'], answer: '3/5', explanation: 'Kurangkan pembilang: 4 - 1 = 3. Hasilnya 3/5.' },
  { topic: 'Pengurangan', question: '5/6 - 1/3 = ...', options: ['4/3', '1/2', '2/3', '1/3'], answer: '1/2', explanation: 'Ubah 1/3 menjadi 2/6. Jadi 5/6 - 2/6 = 3/6 = 1/2.' },

  { topic: 'Perkalian', question: '1/2 × 1/2 = ...', options: ['1/4', '2/4', '1/2', '2'], answer: '1/4', explanation: 'Kalikan pembilang dan penyebut: 1×1 / 2×2 = 1/4.' },
  { topic: 'Perkalian', question: '2/3 × 1/2 = ...', options: ['2/5', '2/6', '3/4', '1/3'], answer: '2/6', explanation: 'Kalikan 2×1 dan 3×2. Hasilnya 2/6 atau 1/3.' },
  { topic: 'Perkalian', question: '2/5 × 3/4 = ...', options: ['6/20', '5/9', '6/9', '5/20'], answer: '6/20', explanation: 'Kalikan pembilang 2×3 dan penyebut 5×4. Hasilnya 6/20 atau 3/10.' },
  { topic: 'Perkalian', question: '3/4 × 2/3 = ...', options: ['6/12', '5/7', '6/7', '3/12'], answer: '6/12', explanation: '3×2 / 4×3 = 6/12 = 1/2.' },
  { topic: 'Perkalian', question: '1/3 × 3/5 = ...', options: ['3/15', '4/8', '1/5', '3/8'], answer: '3/15', explanation: 'Kalikan menjadi 3/15, lalu sederhanakan menjadi 1/5.' },

  { topic: 'Pembagian', question: '1/2 ÷ 1/2 = ...', options: ['1/4', '1', '2', '1/2'], answer: '1', explanation: 'Balik pecahan kedua: 1/2 × 2/1 = 2/2 = 1.' },
  { topic: 'Pembagian', question: '1/3 ÷ 1/2 = ...', options: ['2/3', '1/6', '3/2', '1/5'], answer: '2/3', explanation: 'Balik pecahan kedua: 1/3 × 2/1 = 2/3.' },
  { topic: 'Pembagian', question: '2/3 ÷ 4/5 = ...', options: ['5/6', '8/15', '6/5', '2/5'], answer: '5/6', explanation: '2/3 × 5/4 = 10/12 = 5/6.' },
  { topic: 'Pembagian', question: '3/4 ÷ 1/2 = ...', options: ['3/8', '3/2', '1/2', '2/3'], answer: '3/2', explanation: '3/4 × 2/1 = 6/4 = 3/2.' },
  { topic: 'Pembagian', question: '2/5 ÷ 1/5 = ...', options: ['2', '1/2', '2/25', '3'], answer: '2', explanation: '2/5 × 5/1 = 10/5 = 2.' },
]

const panduanRMT: Record<string, string[]> = {
  Penjumlahan: [
    'Amati kedua pecahan. Apakah penyebutnya sudah sama?',
    'Jika berbeda, bagaimana cara menyamakan penyebut?',
    'Setelah penyebut sama, bagaimana cara menjumlahkan pembilang?'
  ],
  Pengurangan: [
    'Amati kedua pecahan. Apakah penyebutnya sudah sama?',
    'Bagaimana cara menyamakan penyebut jika berbeda?',
    'Setelah itu, bagaimana cara menentukan selisih pembilang?'
  ],
  Perkalian: [
    'Perhatikan pembilang dan penyebut dari kedua pecahan.',
    'Bagaimana pola perkalian pembilang dan penyebut?',
    'Apakah hasilnya masih dapat disederhanakan?'
  ],
  Pembagian: [
    'Perhatikan pecahan pertama dan pecahan kedua.',
    'Apa yang perlu dilakukan terhadap pecahan kedua?',
    'Bagaimana hubungan pembagian pecahan dengan perkalian?'
  ]
}

function acakSoal(): Question[] {
  return [...questions].sort(() => Math.random() - 0.5).slice(0, 5)
}

function Latihan() {
  const [soal, setSoal] = useState<Question[]>(acakSoal)
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState('')
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const [reflection, setReflection] = useState('')

  const current = soal[index]
  const correct = selected === current.answer

  function nextQuestion() {
    const updatedScore = score + (correct ? 1 : 0)
    setScore(updatedScore)

    if (index === 4) {
      setFinished(true)
    } else {
      setIndex(index + 1)
      setSelected('')
    }
  }

  function restart() {
    setSoal(acakSoal())
    setIndex(0)
    setSelected('')
    setScore(0)
    setFinished(false)
    setReflection('')
  }

  return (
    <main className="latihan-page">
      <style>{`
        .latihan-page {
          min-height: 100vh;
          padding-bottom: 60px;
          background: linear-gradient(135deg, #f6fcf7, #fff1f5);
          color: #456c50;
        }
        .latihan-page * { box-sizing: border-box; }
        .latihan-navbar {
          display: flex; justify-content: space-between; align-items: center;
          padding: 24px 8%; background: rgba(255,255,255,.85);
          border-bottom: 1px solid #e5f0e7;
        }
        .latihan-navbar h2 { font-size: 28px; color: #57936a; }
        .latihan-navbar a { color: #679474; font-weight: 800; }
        .latihan-header { text-align: center; padding: 55px 20px 25px; }
        .latihan-header .tag {
          color: #d995b0; letter-spacing: 3px; font-size: 13px; font-weight: 900;
        }
        .latihan-header h1 {
          font-size: clamp(30px, 5vw, 44px); color: #4c8059; margin: 15px 0 10px;
        }
        .latihan-header p:last-child { color: #879c8b; font-size: 16px; }
        .latihan-card {
          width: 90%; max-width: 760px; margin: 20px auto; padding: 38px;
          background: rgba(255,255,255,.94); border: 2px solid #e5f0e7;
          border-radius: 30px; box-shadow: 0 15px 40px rgba(91,139,102,.10);
        }
        .latihan-info {
          display: flex; justify-content: space-between; align-items: center;
          gap: 10px; flex-wrap: wrap; font-size: 14px;
        }
        .latihan-topic {
          background: #eaf6ec; color: #60916b; padding: 9px 17px;
          border-radius: 20px; font-weight: 800;
        }
        .latihan-number { color: #d18ca8; font-weight: 900; }
        .latihan-progress {
          height: 10px; background: #f6e9ef; border-radius: 20px;
          margin: 22px 0 30px; overflow: hidden;
        }
        .latihan-progress-fill {
          height: 100%; background: linear-gradient(90deg,#91cda0,#e5a9c2);
          border-radius: 20px; transition: width .4s ease;
        }
        .latihan-card h2 { font-size: 21px; color: #527c5d; margin-bottom: 20px; }
        .rmt-box {
          padding: 18px 20px; margin: 15px 0; border-radius: 18px;
          background: #f2f9f3; border: 1px solid #e0eee2; line-height: 1.7;
          color: #66846c;
        }
        .rmt-box strong { color: #568363; }
        .rmt-box ol { padding-left: 22px; margin-bottom: 0; }
        .latihan-question {
          padding: 27px 15px; background: linear-gradient(120deg,#edf8ef,#fff0f5);
          border: 1px solid #e5eee6; border-radius: 22px; text-align: center;
          font-size: 38px; font-weight: 900; color: #568363; margin-bottom: 25px;
        }
        .latihan-options { display: grid; grid-template-columns: repeat(2,1fr); gap: 14px; }
        .latihan-option {
          padding: 18px; border-radius: 17px; border: 2px solid #e8efe8;
          background: white; color: #66846c; font-size: 17px; font-weight: 800;
          cursor: pointer; transition: .25s ease;
        }
        .latihan-option:hover { border-color: #a7d2ae; background: #f3faf4; }
        .latihan-option.selected {
          border-color: #85bd91; background: #eaf6ec; color: #4c8059;
        }
        .latihan-option:disabled { cursor: default; }
        .latihan-feedback {
          margin-top: 23px; padding: 20px; border-radius: 18px;
          background: #fff4f7; border: 1px solid #f1dce5;
          color: #93677a; line-height: 1.7;
        }
        .latihan-feedback strong { color: #63916d; }
        .latihan-next {
          display: block; width: 100%; margin-top: 25px; padding: 16px;
          border: none; border-radius: 30px;
          background: linear-gradient(100deg,#8fc99d,#e5a9c2);
          color: white; font-size: 16px; font-weight: 900; cursor: pointer;
        }
        .latihan-next:disabled { opacity: .45; cursor: not-allowed; }
        .latihan-result { text-align: center; padding: 40px 30px; }
        .latihan-result .emoji { font-size: 65px; margin-bottom: 15px; }
        .latihan-result h1 { color: #568363; font-size: 32px; margin-bottom: 12px; }
        .latihan-result p { color: #84988a; line-height: 1.8; }
        .latihan-score {
          display: inline-block; margin: 25px 0 15px; padding: 18px 40px;
          border-radius: 22px; background: linear-gradient(120deg,#eaf6ec,#fff0f5);
          color: #568363; font-size: 30px; font-weight: 900;
        }
        .reflection-select {
          width: 100%; padding: 14px; border: 2px solid #e5eee6;
          border-radius: 14px; color: #66846c; background: white; font-size: 15px;
          margin-top: 12px;
        }
        @media (max-width:600px) {
          .latihan-navbar { padding: 20px 5%; }
          .latihan-navbar h2 { font-size: 22px; }
          .latihan-card { padding: 23px 18px; }
          .latihan-options { grid-template-columns: 1fr; }
          .latihan-question { font-size: 30px; }
          .latihan-header { padding-top: 40px; }
        }
      `}</style>

      <nav className="latihan-navbar">
        <h2>FracSmart. 🌷</h2>
        <Link to="/menu-belajar">← Menu Belajar</Link>
      </nav>

      <header className="latihan-header">
        <p className="tag">RIGOROUS MATHEMATICAL THINKING</p>
        <h1>Latihan Interaktif ✨</h1>
        <p>Pahami konsep, temukan pola, dan bangun pemahaman matematismu!</p>
      </header>

      {!finished ? (
        <section className="latihan-card">
          <div className="latihan-info">
            <span className="latihan-topic">{current.topic}</span>
            <span className="latihan-number">Soal {index + 1} dari 5</span>
          </div>

          <div className="latihan-progress">
            <div className="latihan-progress-fill" style={{ width: `${((index + 1) / 5) * 100}%` }} />
          </div>

          <div className="rmt-box">
            <strong>🧠 Tahap I — Pengembangan Kognitif</strong>
            <p>Amati soal dan identifikasi informasi yang diketahui. Perhatikan operasi hitung pecahan yang digunakan.</p>
          </div>

          <h2>Amati soal berikut!</h2>
          <div className="latihan-question">{current.question}</div>

          <div className="rmt-box">
            <strong>🔎 Tahap II — Pengembangan Proses dan Konsep</strong>
            <ol>
              {panduanRMT[current.topic].map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ol>
          </div>

          <h2>Pilih jawaban yang menurutmu benar:</h2>
          <div className="latihan-options">
            {current.options.map((option, i) => (
              <button
                key={i}
                disabled={!!selected}
                className={`latihan-option ${selected === option ? 'selected' : ''}`}
                onClick={() => setSelected(option)}
              >
                {String.fromCharCode(65 + i)}. {option}
              </button>
            ))}
          </div>

          {selected && (
            <>
              <div className="latihan-feedback">
                <strong>{correct ? '🎉 Jawaban kamu benar!' : '🌷 Belum tepat, yuk pelajari lagi!'}</strong>
                <p>{current.explanation}</p>
                <p>Jawaban yang benar: <strong>{current.answer}</strong></p>
              </div>

              <div className="rmt-box">
                <strong>📚 Tahap III — Praktik Konstruksi Konseptual</strong>
                <p>
                  Perhatikan kembali langkah penyelesaian. Coba jelaskan alasan
                  mengapa operasi tersebut menghasilkan jawaban yang benar.
                  Hubungkan cara penyelesaian dengan konsep pecahan yang telah dipelajari.
                </p>
              </div>
            </>
          )}

          <button className="latihan-next" disabled={!selected} onClick={nextQuestion}>
            {index === 4 ? 'Lihat Hasil Latihan →' : 'Soal Berikutnya →'}
          </button>
        </section>
      ) : (
        <section className="latihan-card latihan-result">
          <div className="emoji">{score >= 4 ? '🎉' : '🌱'}</div>
          <h1>{score >= 4 ? 'Hebat! Kamu Berhasil!' : 'Tetap Semangat!'}</h1>
          <p>
            {score >= 4
              ? 'Kamu berhasil menyelesaikan latihan pecahan dengan baik.'
              : 'Terus belajar dan pahami kembali konsep yang belum dikuasai.'}
          </p>

          <div className="latihan-score">Nilai: {score * 20}</div>
          <p>Jawaban benar: {score} dari 5 soal</p>
          <p>Nilai minimal kelulusan: 70</p>

          <div className="rmt-box" style={{ textAlign: 'left' }}>
            <strong>🪞 Refleksi Pembelajaran</strong>
            <p>Setelah menyelesaikan latihan, bagaimana kamu memahami proses belajar pecahan?</p>
            <select
              className="reflection-select"
              value={reflection}
              onChange={(e) => setReflection(e.target.value)}
            >
              <option value="">Pilih refleksi kamu</option>
              <option value="Saya sudah memahami konsep dan langkah operasi pecahan.">Saya sudah memahami konsep dan langkah operasi pecahan.</option>
              <option value="Saya mulai memahami, tetapi masih perlu berlatih.">Saya mulai memahami, tetapi masih perlu berlatih.</option>
              <option value="Saya masih kesulitan memahami beberapa operasi pecahan.">Saya masih kesulitan memahami beberapa operasi pecahan.</option>
            </select>
            {reflection && <p><strong>Refleksi kamu:</strong> {reflection}</p>}
          </div>

          <button className="latihan-next" onClick={restart}>↻ Coba Latihan Lagi</button>
          <Link to="/menu-belajar" style={{ display: 'inline-block', marginTop: 22, color: '#679474', fontWeight: 800 }}>
            ← Kembali ke Menu Belajar
          </Link>
        </section>
      )}
    </main>
  )
}

export default Latihan
