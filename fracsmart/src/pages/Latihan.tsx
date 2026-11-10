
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
  // PENJUMLAHAN
  { topic: 'Penjumlahan', question: '1/2 + 1/2 = ...', options: ['1/2', '1', '2', '1/4'], answer: '1', explanation: '1/2 + 1/2 = 2/2 = 1.' },
  { topic: 'Penjumlahan', question: '1/3 + 1/3 = ...', options: ['2/3', '1/6', '2/6', '1'], answer: '2/3', explanation: 'Penyebut sama, jumlahkan pembilang: 1 + 1 = 2.' },
  { topic: 'Penjumlahan', question: '1/2 + 1/4 = ...', options: ['2/6', '3/4', '1/4', '2/4'], answer: '3/4', explanation: 'Ubah 1/2 menjadi 2/4, lalu 2/4 + 1/4 = 3/4.' },
  { topic: 'Penjumlahan', question: '2/5 + 1/5 = ...', options: ['3/10', '1/5', '3/5', '2/5'], answer: '3/5', explanation: 'Jumlahkan pembilang: 2 + 1 = 3.' },
  { topic: 'Penjumlahan', question: '1/3 + 1/6 = ...', options: ['2/9', '1/2', '2/6', '1/3'], answer: '1/2', explanation: 'Ubah 1/3 menjadi 2/6. Jadi 3/6 = 1/2.' },

  // PENGURANGAN
  { topic: 'Pengurangan', question: '3/4 - 1/4 = ...', options: ['2/4', '4/4', '1/4', '2/8'], answer: '2/4', explanation: 'Kurangkan pembilang: 3 - 1 = 2. Hasil 2/4 atau 1/2.' },
  { topic: 'Pengurangan', question: '5/6 - 2/6 = ...', options: ['3/6', '7/6', '3/12', '2/6'], answer: '3/6', explanation: '5/6 - 2/6 = 3/6 atau 1/2.' },
  { topic: 'Pengurangan', question: '3/4 - 1/2 = ...', options: ['1/4', '2/4', '1/2', '3/2'], answer: '1/4', explanation: 'Ubah 1/2 menjadi 2/4. Jadi 3/4 - 2/4 = 1/4.' },
  { topic: 'Pengurangan', question: '4/5 - 1/5 = ...', options: ['3/5', '5/5', '3/10', '2/5'], answer: '3/5', explanation: 'Kurangkan pembilang: 4 - 1 = 3.' },
  { topic: 'Pengurangan', question: '5/6 - 1/3 = ...', options: ['4/3', '1/2', '2/3', '1/3'], answer: '1/2', explanation: 'Ubah 1/3 menjadi 2/6. Jadi 5/6 - 2/6 = 3/6 = 1/2.' },

  // PERKALIAN
  { topic: 'Perkalian', question: '1/2 × 1/2 = ...', options: ['1/4', '2/4', '1/2', '2'], answer: '1/4', explanation: 'Kalikan pembilang dan penyebut: 1×1 / 2×2 = 1/4.' },
  { topic: 'Perkalian', question: '2/3 × 1/2 = ...', options: ['2/5', '2/6', '3/4', '1/3'], answer: '2/6', explanation: '2×1 / 3×2 = 2/6 = 1/3.' },
  { topic: 'Perkalian', question: '2/5 × 3/4 = ...', options: ['6/20', '5/9', '6/9', '5/20'], answer: '6/20', explanation: 'Kalikan pembilang 2×3 dan penyebut 5×4. Hasil 6/20 atau 3/10.' },
  { topic: 'Perkalian', question: '3/4 × 2/3 = ...', options: ['6/12', '5/7', '6/7', '3/12'], answer: '6/12', explanation: '3×2 / 4×3 = 6/12 = 1/2.' },
  { topic: 'Perkalian', question: '1/3 × 3/5 = ...', options: ['3/15', '4/8', '1/5', '3/8'], answer: '3/15', explanation: 'Kalikan menjadi 3/15, lalu sederhanakan menjadi 1/5.' },

  // PEMBAGIAN
  { topic: 'Pembagian', question: '1/2 ÷ 1/2 = ...', options: ['1/4', '1', '2', '1/2'], answer: '1', explanation: '1/2 × 2/1 = 2/2 = 1.' },
  { topic: 'Pembagian', question: '1/3 ÷ 1/2 = ...', options: ['2/3', '1/6', '3/2', '1/5'], answer: '2/3', explanation: 'Balik pecahan kedua: 1/3 × 2/1 = 2/3.' },
  { topic: 'Pembagian', question: '2/3 ÷ 4/5 = ...', options: ['5/6', '8/15', '6/5', '2/5'], answer: '5/6', explanation: '2/3 × 5/4 = 10/12 = 5/6.' },
  { topic: 'Pembagian', question: '3/4 ÷ 1/2 = ...', options: ['3/8', '3/2', '1/2', '2/3'], answer: '3/2', explanation: '3/4 × 2/1 = 6/4 = 3/2.' },
  { topic: 'Pembagian', question: '2/5 ÷ 1/5 = ...', options: ['2', '1/2', '2/25', '3'], answer: '2', explanation: '2/5 × 5/1 = 10/5 = 2.' },
]

function Latihan() {
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState('')
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const [answers, setAnswers] = useState<string[]>([])

  const current = questions[index]
  const correct = selected === current.answer

  function nextQuestion() {
    const newAnswers = [...answers, selected]
    setAnswers(newAnswers)

    if (correct) setScore(score + 1)

    if (index === questions.length - 1) {
      setFinished(true)
    } else {
      setIndex(index + 1)
      setSelected('')
    }
  }

  function restart() {
    setIndex(0)
    setSelected('')
    setScore(0)
    setFinished(false)
    setAnswers([])
  }

  if (finished) {
    const finalScore = Math.round(
  (score / questions.length) * 100
)

    return (
      <main className="materi-page">
        <nav className="navbar">
          <h2>FracSmart.</h2>
          <Link to="/">← Beranda</Link>
        </nav>

        <section className="materi-detail" style={{ maxWidth: 650, margin: '70px auto', textAlign: 'center' }}>
          <div style={{ fontSize: 55 }}>🎉</div>
          <h1>Latihan Selesai!</h1>
          <p>Terima kasih sudah menyelesaikan 20 soal.</p>
          <div className="contoh-rumus">
            Nilai Kamu: {finalScore}
          </div>
          <p>Jawaban benar: {score + (correct ? 1 : 0)} dari 20 soal</p>
          <button className="btn-primary" onClick={restart}>
            Ulangi Latihan
          </button>
          <br /><br />
          <Link to="/">Kembali ke Beranda</Link>
        </section>
      </main>
    )
  }

  return (
    <main className="materi-page">
      <nav className="navbar">
        <h2>FracSmart.</h2>
        <Link to="/">← Beranda</Link>
      </nav>

      <section className="materi-header">
        <p className="subtitle">UJI PEMAHAMANMU</p>
        <h1>Latihan Interaktif</h1>
        <p>Kerjakan 20 soal operasi hitung pecahan.</p>
      </section>

      <section className="materi-detail" style={{ maxWidth: 750, margin: '20px auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
          <strong>{current.topic}</strong>
          <strong>Soal {index + 1} dari {questions.length}</strong>
        </div>

        <div style={{ background: '#eee7ff', height: 9, borderRadius: 20, margin: '18px 0' }}>
          <div style={{
            width: `${((index + 1) / questions.length) * 100}%`,
            height: '100%',
            background: '#7956b5',
            borderRadius: 20
          }} />
        </div>

        <h2 style={{ marginTop: 30 }}>Berapa hasil dari soal berikut?</h2>
        <div className="contoh-rumus">{current.question}</div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {current.options.map((option, i) => (
            <button
              key={i}
              onClick={() => setSelected(option)}
              style={{
                padding: 18,
                borderRadius: 13,
                border: selected === option ? '2px solid #7956b5' : '1px solid #eee8fa',
                background: selected === option ? '#eee7ff' : 'white',
                color: '#35245f',
                fontWeight: 800,
                cursor: 'pointer'
              }}
            >
              {String.fromCharCode(65 + i)}. {option}
            </button>
          ))}
        </div>

        {selected && (
          <div className="materi-box">
            <strong>{correct ? 'Jawaban benar!' : 'Belum tepat, pelajari pembahasannya.'}</strong>
            <p>{current.explanation}</p>
            <p>Jawaban yang benar: <strong>{current.answer}</strong></p>
          </div>
        )}

        <button
          className="btn-primary"
          style={{ marginTop: 25, opacity: selected ? 1 : 0.5 }}
          disabled={!selected}
          onClick={nextQuestion}
        >
          {index === questions.length - 1 ? 'Lihat Nilai' : 'Soal Berikutnya →'}
        </button>
      </section>
    </main>
  )
}

export default Latihan