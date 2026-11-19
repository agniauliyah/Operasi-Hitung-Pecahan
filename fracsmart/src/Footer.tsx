
function Footer() {
  return (
    <footer className="fracsmart-footer">
      <style>{`
        .fracsmart-footer {
          padding: 35px 20px;
          text-align: center;
          background: rgba(255,255,255,0.85);
          border-top: 1px solid #e5f0e7;
          color: #66856d;
        }

        .fracsmart-footer h2 {
          color: #57936a;
          font-size: 25px;
          margin-bottom: 7px;
        }

        .fracsmart-footer .footer-tagline {
          color: #91a795;
          font-size: 13px;
          margin-bottom: 22px;
        }

        .fracsmart-footer .footer-label {
          color: #d18ca8;
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 2px;
          margin-bottom: 8px;
        }

        .fracsmart-footer .footer-name {
          color: #568363;
          font-weight: 900;
          font-size: 17px;
          margin-bottom: 8px;
        }

        .fracsmart-footer p {
          font-size: 13px;
          line-height: 1.8;
        }

        .fracsmart-footer .footer-copyright {
          margin-top: 22px;
          color: #a0b3a3;
          font-size: 12px;
        }
      `}</style>

      <h2>FracSmart. 🌷</h2>
      <p className="footer-tagline">
        Understand Fractions, Make Math Easier!
      </p>

      <p className="footer-label">DIBUAT OLEH</p>
      <p className="footer-name">AGNIA UL AULIYAH</p>
      <p>Pendidikan Matematika 2025</p>
      <p>Fakultas Keguruan dan Ilmu Pendidikan</p>
      <p>Universitas Sultan Ageng Tirtayasa</p>

      <p className="footer-copyright">
        © 2026 FracSmart. All Rights Reserved.
      </p>
    </footer>
  )
}

export default Footer