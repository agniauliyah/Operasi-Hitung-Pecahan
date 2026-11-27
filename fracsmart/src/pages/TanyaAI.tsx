import { Link } from 'react-router-dom'
import AITutor from '../components/AITutor'

export default function TanyaAI() {
  return <main style={{ minHeight: '100vh', paddingBottom: 30, background: 'linear-gradient(135deg,#f7fcf8,#fff1f5)' }}>
    <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '22px 7%', background: '#ffffffdf', borderBottom: '1px solid #e5f0e7' }}>
      <strong style={{ color: '#57936a', fontSize: 23 }}>FracSmart. 🌷</strong>
      <Link to="/menu-belajar" style={{ color: '#679474', fontWeight: 800 }}>← Menu Belajar</Link>
    </nav>
    <section style={{ textAlign: 'center', padding: '48px 18px 12px' }}>
      <p style={{ color: '#d995b0', letterSpacing: 2, fontWeight: 900 }}>RUANG DISKUSI MATEMATIKA</p>
      <h1 style={{ color: '#4c8059', fontSize: 'clamp(28px,5vw,42px)', margin: '12px 0' }}>Tanya AI Tutor 🤖</h1>
      <p style={{ color: '#879c8b' }}>Pahami konsep pecahan langkah demi langkah.</p>
    </section>
    <AITutor />
  </main>
}
