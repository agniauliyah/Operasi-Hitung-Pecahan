import { useEffect, useRef, useState } from 'react'

type Message = { role: 'user' | 'assistant'; content: string }

function renderText(value: string) {
  const clean = value.replace(/\\times/g, '×').replace(/\\pi/g, 'π')
    .replace(/\\frac\s*\{([^{}]+)\}\s*\{([^{}]+)\}/g, '$1/$2').replace(/\br\^2\b/g, 'r²')
  return clean.split('\n').map((line, i) => {
    const label = line.match(/^\*\*(Jawaban|Coba pikirkan):\*\*\s*(.*)$/)
    const heading = line.match(/^\*\*([^*]+):\*\*\s*(.*)$/)
    const bullet = line.match(/^[-•]\s+(.*)$/)
    const numbered = line.match(/^(\d+)[.)]\s+(.*)$/)
    const parts = (text: string) => text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g).map((part, j) =>
      part.startsWith('**') ? <strong key={j}>{part.slice(2, -2)}</strong> :
      part.startsWith('*') ? <em key={j}>{part.slice(1, -1)}</em> :
      part.startsWith('`') ? <code key={j}>{part.slice(1, -1)}</code> : part)
    if (!line.trim()) return <div key={i} style={{ height: 7 }} />
    if (label) return <div key={i} className={label[1] === 'Jawaban' ? 'ai-answer-box' : 'ai-think-box'}><strong>{label[1]}:</strong> {parts(label[2])}</div>
    if (heading) return <p key={i}><strong>{heading[1]}:</strong> {parts(heading[2])}</p>
    if (bullet) return <p key={i}>• {parts(bullet[1])}</p>
    if (numbered) return <p key={i}>{numbered[1]}. {parts(numbered[2])}</p>
    if (line.startsWith('> ')) return <blockquote key={i}>{parts(line.slice(2))}</blockquote>
    return <p key={i}>{parts(line)}</p>
  })
}

export default function AITutor() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [reply, setReply] = useState('')
  const [busy, setBusy] = useState(false)
  const [thinking, setThinking] = useState(false)
  const [error, setError] = useState('')
  const aborter = useRef<AbortController | null>(null)
  const bottom = useRef<HTMLDivElement>(null)
  useEffect(() => { bottom.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages, reply, thinking])

  async function ask(text = input, retry = false) {
    const prompt = text.trim()
    if (!prompt || busy) return
    if (prompt.length > 1000) { setError('Pesan maksimal 1.000 karakter.'); return }
    const history = retry ? messages : [...messages, { role: 'user' as const, content: prompt }]
    setMessages(history)
    setInput('')
    setReply('')
    setError('')
    setBusy(true)
    setThinking(true)
    const controller = new AbortController()
    aborter.current = controller
    let full = ''
    try {
      const response = await fetch(`${(import.meta.env.VITE_AI_API_URL || 'http://localhost:3001').replace(/\/$/, '')}/api/ai`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history.slice(-10) }), signal: controller.signal,
      })
      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        throw new Error(data.error || 'AI belum dapat menjawab. Coba lagi nanti.')
      }
      if (!response.body) throw new Error('Streaming tidak didukung browser ini.')
      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      while (true) {
        const { value, done } = await reader.read()
        if (done) break
        full += decoder.decode(value, { stream: true })
        setThinking(false)
        setReply(full)
      }
      full += decoder.decode()
      if (full.trim()) setMessages([...history, { role: 'assistant', content: full }])
      else throw new Error('AI belum memberikan jawaban.')
      setReply('')
    } catch (e) {
      if (e instanceof Error && e.name !== 'AbortError') setError(e.message)
      if (full.trim()) setMessages([...history, { role: 'assistant', content: full }])
      setReply('')
    } finally {
      setBusy(false); setThinking(false); aborter.current = null
    }
  }
  function stop() {
    aborter.current?.abort()
    if (reply.trim()) setMessages((old) => [...old, { role: 'assistant', content: reply }])
    setReply(''); setBusy(false); setThinking(false)
  }
  async function copy(text: string) {
    try { await navigator.clipboard.writeText(text); setError('Jawaban berhasil disalin.') }
    catch { setError('Tidak dapat menyalin pada perangkat ini.') }
  }
  const suggestions = ['Apa itu pecahan senilai?', 'Bagaimana menghitung 1/2 + 1/4?', 'Mengapa penyebut harus disamakan?']
  return <section className="frac-ai">
    <style>{`
      .frac-ai{max-width:850px;width:94%;margin:30px auto 60px;background:white;border:1px solid #e2efe5;border-radius:25px;overflow:hidden;box-shadow:0 12px 35px #5b8b6612;color:#456d52}
      .frac-ai header{padding:20px 24px;background:linear-gradient(110deg,#e8f6eb,#fff0f5);display:flex;gap:12px;align-items:center}
      .frac-ai header span{font-size:28px}.frac-ai header h2{color:#4e845d}.frac-ai header p{font-size:13px;color:#829989}
      .frac-ai-thread{padding:20px;min-height:260px;max-height:55vh;overflow:auto;background:#fcfefc}
      .frac-ai-empty{text-align:center;padding:32px 5px;color:#84988a}.frac-ai-empty strong{display:block;color:#5b8c68;font-size:19px;margin-bottom:8px}
      .frac-ai-suggest{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:18px}.frac-ai-suggest button{border:1px solid #dcecdf;background:white;color:#64856b;border-radius:18px;padding:9px 12px;cursor:pointer}
      .frac-ai-bubble{max-width:88%;padding:13px 16px;margin:12px 0;border-radius:17px;line-height:1.7;overflow-wrap:anywhere}.frac-ai-bubble.user{margin-left:auto;background:#e8f5eb;border:1px solid #d6eadb;border-bottom-right-radius:5px}.frac-ai-bubble.assistant{background:white;border:1px solid #edf0e9;border-bottom-left-radius:5px}
      .frac-ai-bubble small{display:block;font-weight:900;color:#77a181;margin-bottom:5px}.frac-ai-bubble p{margin:4px 0}.frac-ai-bubble code{background:#f1f5f1;padding:2px 5px;border-radius:5px}
      .ai-answer-box,.ai-think-box{padding:11px 13px;margin:8px 0;border-radius:11px}.ai-answer-box{background:#fff6df;border-left:4px solid #e5b84f}.ai-think-box{background:#eaf5ff;border-left:4px solid #8abbe5}
      .frac-ai-actions{display:flex;gap:12px}.frac-ai-actions button{border:0;background:none;color:#78a081;cursor:pointer;font-size:12px}
      .frac-ai-thinking{color:#8a9c8e;font-style:italic;padding:10px}.frac-ai-thinking:after{content:'▍';animation:fracblink .8s steps(2) infinite}@keyframes fracblink{50%{opacity:0}}
      .frac-ai-error{margin:0 20px 12px;padding:11px;background:#fff0f2;color:#a45f77;border-radius:11px}
      .frac-ai-compose{padding:14px;display:flex;gap:9px;border-top:1px solid #edf2ed;align-items:flex-end}.frac-ai-compose textarea{flex:1;min-width:0;min-height:52px;max-height:130px;resize:vertical;border:1px solid #dceade;border-radius:14px;padding:12px;color:#456d52}
      .frac-ai-compose button{border:0;border-radius:13px;padding:13px 17px;font-weight:900;cursor:pointer}.frac-ai-send{background:linear-gradient(110deg,#83c797,#e7a9c2);color:white}.frac-ai-send:disabled{opacity:.5}.frac-ai-stop{background:#fff0f2;color:#a45f77}
      @media(max-width:560px){.frac-ai-thread{padding:13px}.frac-ai-bubble{max-width:96%}.frac-ai-compose{padding:10px}}
    `}</style>
    <header><span>🌷</span><div><h2>AI Tutor FracSmart</h2><p>Teman belajar matematika • Pendekatan RMT</p></div></header>
    <div className="frac-ai-thread" aria-live="polite">
      {!messages.length && !reply && <div className="frac-ai-empty"><strong>Halo! Mau belajar pecahan apa hari ini?</strong>Aku akan membantumu memahami langkah dan alasannya.<div className="frac-ai-suggest">{suggestions.map(s => <button key={s} onClick={() => ask(s)}>{s}</button>)}</div></div>}
      {messages.map((m,i) => <div key={i} className={`frac-ai-bubble ${m.role}`}><small>{m.role === 'user' ? 'Kamu' : '🌷 AI Tutor'}</small>{renderText(m.content)}{m.role === 'assistant' && <div className="frac-ai-actions"><button onClick={() => copy(m.content)}>Salin</button><button onClick={() => ask(messages.filter(x => x.role === 'user').at(-1)?.content || '', true)}>Jawab ulang</button></div>}</div>)}
      {thinking && <div className="frac-ai-thinking">Sedang berpikir...</div>}
      {reply && <div className="frac-ai-bubble assistant"><small>🌷 AI Tutor</small>{renderText(reply)}<span className="frac-ai-thinking"> </span></div>}
      <div ref={bottom}/>
    </div>
    {error && <div className="frac-ai-error">{error}</div>}
    <form className="frac-ai-compose" onSubmit={e => {e.preventDefault();ask()}}>
      <textarea value={input} maxLength={1000} placeholder="Tulis pertanyaan matematika..." onChange={e => setInput(e.target.value)} onKeyDown={e => {if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();ask()}}}/>
      {busy ? <button type="button" className="frac-ai-stop" onClick={stop}>Stop</button> : <button className="frac-ai-send" disabled={!input.trim()}>Kirim</button>}
    </form>
  </section>
}
