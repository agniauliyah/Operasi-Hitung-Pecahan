
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { getAIConfig } = require('./ai-config');
const { RMT_SYSTEM_PROMPT } = require('./system-prompt');

const app = express();
const PORT = Number(process.env.PORT || 3001);
const rateBuckets = new Map();

const allowedOrigins = (
  process.env.FRONTEND_URL ||
  'http://localhost:5173,http://localhost:5174,https://agniauliyah.github.io'
)
  .split(',')
  .map(origin => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin: [...new Set([
    ...allowedOrigins,
    'https://localhost',
    'http://localhost',
    'capacitor://localhost'
  ])]
}));

app.use(express.json({ limit: '32kb' }));

function allowRequest(ip) {
  const now = Date.now();

  const recent = (rateBuckets.get(ip) || [])
    .filter(time => now - time < 5 * 60 * 1000);

  if (recent.length >= 20) {
    rateBuckets.set(ip, recent);
    return false;
  }

  recent.push(now);
  rateBuckets.set(ip, recent);
  return true;
}

app.get('/', (_req, res) => {
  res.json({
    status: 'success',
    message: 'Server FracSmart aktif.'
  });
});

app.post('/api/ai', async (req, res) => {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';

  if (!allowRequest(ip)) {
    return res.status(429).json({
      error: 'Server AI sedang ramai. Coba lagi beberapa menit.'
    });
  }

  const { apiKey, baseUrl, model } = getAIConfig();

  if (!apiKey) {
    return res.status(503).json({
      error: 'API Key belum dikonfigurasi.'
    });
  }

  const messages = Array.isArray(req.body?.messages)
    ? req.body.messages.slice(-10)
    : [];

  if (!messages.length || messages.some(m =>
    !m ||
    !['user', 'assistant'].includes(m.role) ||
    typeof m.content !== 'string' ||
    !m.content.trim() ||
    m.content.length > 1000
  )) {
    return res.status(400).json({
      error: 'Pesan tidak valid. Maksimal 1.000 karakter per pesan.'
    });
  }

  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, 90000);

  res.on('close', () => {
    if (!res.writableEnded) controller.abort();
  });

  try {
    const upstream = await fetch(
      `${baseUrl.replace(/\/+$/, '')}/chat/completions`,
      {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: model,
          messages: [
            {
              role: 'system',
              content: RMT_SYSTEM_PROMPT
            },
            ...messages
          ]
        })
      }
    );

    if (!upstream.ok) {
      const detail = await upstream.text();

      console.error(
        'Upstream AI error:',
        upstream.status,
        detail.replaceAll(apiKey, '[REDACTED]').slice(0, 1000)
      );

      if (upstream.status === 401 ||
          upstream.status === 403) {
        return res.status(502).json({
          error: 'Kunci AI ditolak. Periksa API Key.'
        });
      }

      if (upstream.status === 429) {
        return res.status(429).json({
          error: 'Kuota AI tercapai. Silakan coba lagi nanti.'
        });
      }

      return res.status(502).json({
        error: 'AI belum dapat menjawab. Silakan coba lagi.'
      });
    }

    const data = await upstream.json();

    const answer = data.choices?.[0]?.message?.content;

    if (typeof answer !== 'string' || !answer.trim()) {
      return res.status(502).json({
        error: 'AI tidak menghasilkan jawaban.'
      });
    }

    console.log('Gemini berhasil memberikan jawaban.');

    res.status(200);
    res.setHeader(
      'Content-Type',
      'text/plain; charset=utf-8'
    );

    return res.send(answer);

  } catch (error) {
    console.error('AI proxy error:', error.message);

    if (!res.headersSent && !res.destroyed) {
      return res.status(
        error.name === 'AbortError' ? 504 : 500
      ).json({
        error: 'Terjadi kendala pada layanan AI.'
      });
    }

  } finally {
    clearTimeout(timeout);
  }
});

app.listen(PORT, () => {
  console.log(`FracSmart server aktif di port ${PORT}`);
});
