
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Pretest.css'

const questions = [
  {
    question: 'Ibu memiliki 2/3 kg tepung. Kemudian, Ibu membeli lagi 1/4 kg tepung. Berapa kg jumlah tepung Ibu sekarang?',
    options: ['A. 3/7 kg', 'B. 8/12 kg', 'C. 11/12 kg', 'D. 1 kg'],
    answer: 2,
  },
  {
    question: 'Sebuah botol berisi 3/4 liter air. Sebanyak 1/3 liter air diminum. Berapa liter air yang tersisa?',
    options: ['A. 5/12 liter', 'B. 2/7 liter', 'C. 1/2 liter', 'D. 7/12 liter'],
    answer: 0,
  },
  {
    question: 'Rina menggunakan 2/5 bagian dari pita sepanjang 10 meter. Berapa meter pita yang digunakan Rina?',
    options: ['A. 2 meter', 'B. 4 meter', 'C. 5 meter', 'D. 8 meter'],
    answer: 1,
  },
  {
    question: 'Pak Budi memiliki 3/4 kg gula. Gula tersebut akan dikemas ke dalam beberapa kantong, masing-masing berisi 1/8 kg. Berapa kantong yang dapat dibuat?',
    options: ['A. 4 kantong', 'B. 5 kantong', 'C. 6 kantong', 'D. 8 kantong'],
    answer: 2,
  },
  {
    question: 'Dalam sebuah kegiatan, 2/5 bagian peserta adalah laki-laki. Jika jumlah seluruh peserta 30 orang, berapa orang peserta perempuan?',
    options: ['A. 10 orang', 'B. 12 orang', 'C. 15 orang', 'D. 18 orang'],
    answer: 3,
  },
]

function Pretest() {
  const navigate = useNavigate()
  const [nama, setNama] = useState('')
  const [answers, setAnswers] = useState<number[]>([])
  const [submitted, setSubmitted] = useState(false)

  const handleAnswer = (questionIndex: number, answerIndex: number) => {
    const updatedAnswers = [...answers]
    updatedAnswers[questionIndex] = answerIndex
    setAnswers(updatedAnswers)
  }

  const score = questions.reduce(
    (total, question, index) =>
      total + (answers[index] === question.answer ? 20 : 0),
    0
  )

  const handleSubmit = () => {
    if (!nama.trim()) {
      alert('Silakan isi nama terlebih dahulu.')
      return
    }

    if (answers.length !== questions.length || answers.some(a => a === undefined)) {
      alert('Silakan jawab seluruh soal terlebih dahulu.')
      return
    }

    setSubmitted(true)
  }

  return (
    <main className="pretest-page">
      <div className="pretest-container">
        <button className="back-button" onClick={() => navigate('/menu-belajar')}>
          ← Kembali ke Menu Belajar
        </button>

        <header className="pretest-header">
          <span className="pretest-label">TES AWAL</span>
          <h1>Prauji Mathematical Literacy</h1>
          <p>
            Kerjakan soal berikut untuk mengetahui kemampuan awal literasi
            matematis pada materi Operasi Hitung Pecahan.
          </p>
        </header>

        {!submitted ? (
          <>
            <section className="pretest-info">
              <label htmlFor="nama">Nama Peserta</label>
              <input
                id="nama"
                type="text"
                placeholder="Masukkan nama lengkap"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
              />
              <p>Jumlah soal: 5 soal</p>
              <p>Petunjuk: Bacalah setiap permasalahan dengan cermat, kemudian pilih satu jawaban yang paling tepat.</p>
            </section>

            {questions.map((question, index) => (
              <section className="pretest-question" key={index}>
                <h3>Soal {index + 1}</h3>
                <p>{question.question}</p>

                <div className="pretest-options">
                  {question.options.map((option, optionIndex) => (
                    <label
                      className={`pretest-option ${
                        answers[index] === optionIndex ? 'selected' : ''
                      }`}
                      key={optionIndex}
                    >
                      <input
                        type="radio"
                        name={`question-${index}`}
                        checked={answers[index] === optionIndex}
                        onChange={() => handleAnswer(index, optionIndex)}
                      />
                      {option}
                    </label>
                  ))}
                </div>
              </section>
            ))}

            <button className="submit-pretest" onClick={handleSubmit}>
              Kirim Jawaban
            </button>
          </>
        ) : (
          <section className="pretest-result">
            <h2>Prauji Selesai!</h2>
            <p>Nama: {nama}</p>
            <div className="pretest-score">{score}</div>
            <p>Nilai Prauji Mathematical Literacy</p>
            <p>
              Jawaban benar: {score / 20} dari {questions.length} soal.
            </p>
            <button
              className="submit-pretest"
              onClick={() => navigate('/menu-belajar')}
            >
              Kembali ke Menu Belajar
            </button>
          </section>
        )}
      </div>
    </main>
  )
}

export default Pretest