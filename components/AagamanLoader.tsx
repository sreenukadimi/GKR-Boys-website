"use client";

export default function AagamanLoader() {
  return (
    <div className="aagaman-loader">
      <div className="aagaman-top">
        <span className="aagaman-text">
          Aagaman Loading<span className="dot">.</span><span className="dot">.</span><span className="dot">.</span>
        </span>
      </div>

      <div className="bar-track">
        <div className="bar-fill" />
      </div>

      <style>{`
        .aagaman-loader {
          width: 100%;
          max-width: 320px;
        }
        .aagaman-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
        }
        .aagaman-text {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--gold-soft);
        }
        .dot {
          animation: dotPulse 1.4s infinite;
          display: inline-block;
        }
        .dot:nth-child(2) { animation-delay: 0.2s; }
        .dot:nth-child(3) { animation-delay: 0.4s; }
        @keyframes dotPulse {
          0%, 60%, 100% { opacity: 0.25; }
          30% { opacity: 1; }
        }

        .bar-track {
          position: relative;
          height: 6px;
          width: 100%;
          border-radius: 999px;
          background: var(--surface);
          border: 1px solid var(--surface-line);
          overflow: hidden;
        }
        .bar-fill {
          position: absolute;
          top: 0;
          left: 0;
          height: 100%;
          width: 40%;
          border-radius: 999px;
          background: linear-gradient(90deg, transparent, var(--gold-soft) 45%, var(--gold) 55%, transparent);
          box-shadow: 0 0 12px 1px rgba(231, 172, 62, 0.65);
          animation: sweep 1.8s ease-in-out infinite;
        }
        @keyframes sweep {
          0% { left: -40%; }
          50% { left: 60%; }
          100% { left: 100%; }
        }
      `}</style>
    </div>
  );
}