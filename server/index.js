
const express = require('express')
const cors = require('cors')
require('dotenv').config()

const app = express()
const PORT = 3001

// Pengaturan koneksi frontend
app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://localhost:5174'
  ]
}))

app.use(express.json())

// Halaman pemeriksaan server
app.get('/', (req, res) => {
  res.json({
    status: 'success',
    message: 'Server FracSmart berhasil dijalankan!'
  })
})

// Pemeriksaan API Key tanpa menampilkan isinya
app.get('/api/status', (req, res) => {
  const apiKey = process.env.DEEPSEEK_API_KEY

  res.json({
    server: 'aktif',
    apiKeyAvailable: Boolean(apiKey),
    apiKeyFormat: apiKey ? apiKey.startsWith('sk-') : false
  })
})

// AI Tutor FracSmart
app.post('/api/chat', async (req, res) => {
  console.log('\n--- PERMINTAAN AI TUTOR ---')

  try {
    const { message } = req.body

    console.log('Pertanyaan diterima:', Boolean(message))

    if (!message || !message.trim()) {
      return res.status(400).json({
        error: 'Pertanyaan tidak boleh kosong.'
      })
    }

    const apiKey = process.env.DEEPSEEK_API_KEY

    console.log('API Key tersedia:', Boolean(apiKey))
    console.log('Format API Key benar:', apiKey?.startsWith('sk-') || false)

    if (!apiKey || !apiKey.startsWith('sk-')) {
      return res.status(500).json({
        error: 'API Key belum tersedia atau formatnya tidak sesuai. Periksa file server/.env.'
      })
    }

    console.log('Menghubungi DeepSeek...')

    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 60000)

    let response

    try {
      response = await fetch('https://api.deepseek.com/chat/completions', {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: [
            {
              role: 'system',
              content: `
Kamu adalah AI Tutor FracSmart, pendamping belajar matematika
yang berfokus pada operasi hitung pecahan.

Gunakan pendekatan Rigorous Mathematical Thinking (RMT):
1. Bantu siswa mengenali informasi dalam soal.
2. Ajak siswa memahami konsep dan menemukan pola.
3. Berikan penjelasan matematis secara bertahap.
4. Jelaskan alasan di balik setiap langkah.
5. Ajak siswa memeriksa dan merefleksikan jawabannya.

Gunakan bahasa Indonesia sederhana, ramah, dan mudah dipahami.
Jangan hanya memberikan hasil akhir.

Jika pertanyaan di luar operasi hitung pecahan, jelaskan dengan
sopan bahwa FracSmart berfokus pada pembelajaran operasi pecahan.
              `
            },
            {
              role: 'user',
              content: message.trim()
            }
          ],
          temperature: 0.7,
          max_tokens: 1200
        })
      })
    } finally {
      clearTimeout(timeout)
    }

    const data = await response.json()

    console.log('Status respons DeepSeek:', response.status)

    if (!response.ok) {
      console.log('DeepSeek menolak permintaan.')

      return res.status(response.status).json({
        error: data.error?.message || 'Permintaan ke DeepSeek gagal.'
      })
    }

    const reply = data.choices?.[0]?.message?.content

    if (!reply) {
      return res.status(502).json({
        error: 'DeepSeek tidak memberikan jawaban. Silakan coba lagi.'
      })
    }

    console.log('Jawaban AI berhasil diterima.')

    return res.json({ reply })

  } catch (error) {
    console.error('Kesalahan AI Tutor:', error.name)

    if (error.name === 'AbortError') {
      return res.status(504).json({
        error: 'Koneksi ke DeepSeek terlalu lama. Silakan coba lagi.'
      })
    }

    return res.status(500).json({
      error: 'Terjadi kesalahan pada server. Periksa koneksi internet dan terminal.'
    })
  }
})

// Menjalankan server
app.listen(PORT, () => {
  console.log('================================')
  console.log('FRACSMART SERVER')
  console.log(`Server aktif: http://localhost:${PORT}`)
  console.log('================================')
})
