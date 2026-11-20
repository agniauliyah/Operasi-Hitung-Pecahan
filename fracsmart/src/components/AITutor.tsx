
import { useState } from 'react'

function AITutor() {
  const [message, setMessage] = useState('')
  const [reply, setReply] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function sendMessage() {
    if (!message.trim() || loading) return

    setLoading(true)
    setError('')
    setReply('')

    try {
      const response = await fetch('http://localhost:3001/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: message.trim() }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Gagal mendapatkan jawaban AI.')
      }

      setReply(data.reply || 'AI belum memberikan jawaban.')
      setMessage('')
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Tidak dapat terhubung ke AI Tutor.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="ai-tutor">
      <style>{`
        .ai-tutor {
          width: 90%;
          max-width: 760px;
          margin: 35px auto;
          padding: 30px;
          background: white;
          border: 2px solid #e5f0e7;
          border-radius: 28px;
          box-shadow: 0 12px 35px rgba(91,139,102,.10);
          color: #527c5d;
        }

        .ai-tutor h2 {
          color: #568363;
          margin-bottom: 10px;
          font-size: 25px;
        }

        .ai-tutor-intro {
          color: #879c8b;
          line-height: 1.7;
          margin-bottom: 22px;
        }

        .ai-tutor-input {
          width: 100%;
          min-height: 110px;
          resize: vertical;
          padding: 16px;
          border: 2px solid #e5eee6;
          border-radius: 16px;
          font-family: inherit;
          font-size: 15px;
          outline: none;
          color: #527c5d;
          box-sizing: border-box;
        }

        .ai-tutor-input:focus {
          border-color: #91cda0;
        }

        .ai-tutor-button {
          width: 100%;
          padding: 15px;
          margin-top: 15px;
          border: none;
          border-radius: 25px;
          background: linear-gradient(100deg,#8fc99d,#e5a9c2);
          color: white;
          font-weight: 900;
          font-size: 16px;
          cursor: pointer;
        }

        .ai-tutor-button:disabled {
          opacity: .5;
          cursor: not-allowed;
        }

        .ai-tutor-reply {
          margin-top: 22px;
          padding: 20px;
          background: #f2f9f3;
          border: 1px solid #e0eee2;
          border-radius: 18px;
          color: #66846c;
          line-height: 1.8;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }

        .ai-tutor-error {
          margin-top: 18px;
          padding: 15px;
          background: #fff1f3;
          border-radius: 14px;
          color: #a45e78;
        }

        @media(max-width:600px) {
          .ai-tutor {
            padding: 22px 17px;
          }
        }
      `}</style>

      <h2>🤖 AI Tutor FracSmart</h2>

      <p className="ai-tutor-intro">
        Yuk, diskusikan soal pecahan bersama AI Tutor!
        Temukan konsep, pahami pola, dan bangun pemahaman
        matematis melalui pendekatan RMT.
      </p>

      <textarea
        className="ai-tutor-input"
        placeholder="Contoh: Bagaimana cara menghitung 1/2 + 1/4?"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button
        className="ai-tutor-button"
        onClick={sendMessage}
        disabled={!message.trim() || loading}
      >
        {loading ? 'Sedang berpikir...' : 'Kirim Pertanyaan →'}
      </button>

      {error && (
        <div className="ai-tutor-error">
          {error}
        </div>
      )}

      {reply && (
        <div className="ai-tutor-reply">
          <strong>🌷 Jawaban AI Tutor:</strong>
          <p>{reply}</p>
        </div>
      )}
    </section>
  )
}

export default AITutor
