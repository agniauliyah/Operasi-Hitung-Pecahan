const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { getAIConfig } = require('./ai-config');
const { RMT_SYSTEM_PROMPT } = require('./system-prompt');
const app = express();
const PORT = Number(process.env.PORT || 3001);
const rateBuckets = new Map();
const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:5173,http://localhost:5174,https://agniauliyah.github.io').split(',').map(x => x.trim()).filter(Boolean);
app.use(cors({ origin: [...new Set([...allowedOrigins, 'https://localhost', 'http://localhost', 'capacitor://localhost'])] }));
app.use(express.json({limit:'32kb'}));
function allowRequest(ip) {
  const now = Date.now();
  if (rateBuckets.size > 1000) for (const [key, times] of rateBuckets) if (times.every(t => now-t >= 300000)) rateBuckets.delete(key);
  const recent = (rateBuckets.get(ip) || []).filter(t => now-t < 300000);
  if (recent.length >= 20) return false;
  recent.push(now); rateBuckets.set(ip,recent); return true;
}
app.get('/', (_req,res) => res.json({status:'success',message:'Server FracSmart aktif.',version:'ai-fallback-1'}));
app.post('/api/ai', async (req,res) => {
  if (!allowRequest(req.ip || 'unknown')) return res.status(429).json({error:'Terlalu banyak permintaan. Coba lagi beberapa menit.'});
  const {apiKey,baseUrl,model} = getAIConfig();
  if (!apiKey) return res.status(503).json({error:'API key belum dikonfigurasi.'});
  const messages = Array.isArray(req.body?.messages) ? req.body.messages.slice(-10) : [];
  if (!messages.length || messages.some(m => !m || !['user','assistant'].includes(m.role) || typeof m.content !== 'string' || !m.content.trim() || m.content.length > 1000)) return res.status(400).json({error:'Pesan tidak valid. Maksimal 1.000 karakter per pesan.'});
  const candidates = [...new Set([model, 'gemini-3.8-flash','gemini-3.1-flash-lite','gemini-3.5-flash-lite'])].slice(0,4);
  const client = new AbortController();
  res.on('close', () => {if (!res.writableEnded) client.abort();});
  let lastStatus = 503;
  const deadline = Date.now()+65000;
  for (const candidate of candidates) {
    if (client.signal.aborted || Date.now() >= deadline) break;
    try {
      const upstream = await fetch(`${baseUrl}/chat/completions`, {
        method:'POST', headers:{'Content-Type':'application/json',Authorization:`Bearer ${apiKey}`},
        signal:AbortSignal.any([client.signal,AbortSignal.timeout(Math.min(20000, Math.max(1,deadline-Date.now())))]),
        body:JSON.stringify({model:candidate, messages:[{role:'system',content:RMT_SYSTEM_PROMPT},...messages]})
      });
      lastStatus = upstream.status;
      if (!upstream.ok) {
        await upstream.body?.cancel().catch(()=>{});
        console.warn('Gemini model/status:',candidate,lastStatus);
        if (lastStatus === 401 || lastStatus === 403) return res.status(502).json({error:'Kunci AI atau izin akses ditolak. Hubungi pengelola aplikasi.'});
        if ([400,404,408,429,500,502,503,504].includes(lastStatus)) continue;
        break;
      }
      const data = await upstream.json();
      const answer = data.choices?.[0]?.message?.content;
      if (typeof answer === 'string' && answer.trim()) {
        console.log('Gemini berhasil:',candidate);
        return res.type('text/plain').send(answer);
      }
      lastStatus=502;
    } catch (err) {
      if (client.signal.aborted) return;
      lastStatus=503; console.warn('Gemini request gagal:',candidate,err.name);
    }
  }
  if (!client.signal.aborted && !res.headersSent) return res.status(lastStatus===429?429:503).json({error:'AI sedang sibuk atau kuota model habis. Materi dan latihan tetap dapat digunakan. Coba lagi nanti.'});
});
app.listen(PORT, () => console.log(`FracSmart server aktif di port ${PORT}`));