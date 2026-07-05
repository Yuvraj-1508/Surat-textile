import React from 'react';
import { Compass, ShoppingBag, Award } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="bg-grid"></div>
      <div className="bg-glow-orb orb-1"></div>
      <div className="bg-glow-orb orb-2"></div>

      <div className="container hero-container animate-fade-in-up">
        <div className="hero-content">
          <div className="badge">
            <Award size={14} className="text-gold" />
            <span>Silk & Synthetic Capital of India</span>
          </div>
          <h1 className="hero-title">
            Crafting India’s <br />
            <span className="gradient-text">Textile Legacy</span>
          </h1>
          <p className="hero-subtitle">
            From medieval maritime trade routes to modern state-of-the-art power looms, Surat manufactures over 40% of India's synthetic fabric. Explore the legacy, markets, and sourcing secrets of the global textile epicenter.
          </p>
          <div className="hero-actions">
            <a href="#sourcing" className="btn btn-primary">
              <Compass size={18} />
              <span>Sourcing Planner</span>
            </a>
            <a href="#markets" className="btn btn-secondary">
              <ShoppingBag size={18} />
              <span>Explore Markets</span>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="loom-visual">
            <div className="weave-background"></div>
            {/* Spinning Jacquard Crest */}
            <div className="jacquard-crest">
              <div className="crest-ring ring-1"></div>
              <div className="crest-ring ring-2"></div>
              <div className="crest-ring ring-3"></div>
              <Award className="crest-icon" size={32} />
            </div>
            {/* Glossy Overlay Fabric */}
            <div className="fabric-shimmer">
              <div className="fabric-label">
                <span className="label-title">SURAT JACQUARD</span>
                <span className="label-code">Premium Weave Pattern</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          position: relative;
          padding-top: 120px;
          overflow: hidden;
          background: radial-gradient(circle at 50% 50%, #150f22 0%, var(--bg-dark) 80%);
        }

        .orb-1 {
          width: 400px;
          height: 400px;
          background: var(--accent-purple);
          top: -100px;
          right: -100px;
        }

        .orb-2 {
          width: 400px;
          height: 400px;
          background: var(--accent-gold);
          bottom: -150px;
          left: -150px;
          opacity: 0.08 !important;
        }

        .hero-container {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 60px;
          align-items: center;
          position: relative;
          z-index: 10;
        }

        .hero-content {
          max-width: 650px;
        }

        .badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(240, 193, 90, 0.06);
          border: 1px solid rgba(240, 193, 90, 0.18);
          padding: 8px 16px;
          border-radius: 20px;
          font-family: var(--font-sans);
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--accent-gold);
          margin-bottom: 24px;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }

        .hero-title {
          font-size: clamp(2.2rem, 5vw, 4rem);
          line-height: 1.1;
          margin-bottom: 24px;
        }

        .hero-subtitle {
          font-size: clamp(1.05rem, 2vw, 1.15rem);
          color: var(--text-muted);
          margin-bottom: 40px;
          line-height: 1.7;
        }

        .hero-actions {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }

        /* Interactive CSS Art Loom Visual */
        .hero-visual {
          position: relative;
          width: 100%;
          height: 460px;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .loom-visual {
          position: relative;
          width: 100%;
          max-width: 400px;
          aspect-ratio: 1 / 1;
          border-radius: 24px;
          border: 1px solid rgba(240, 193, 90, 0.35);
          background: linear-gradient(rgba(20, 15, 29, 0.6), rgba(13, 11, 17, 0.85)), url('/hero_fabric.png') no-repeat center/cover;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6), 0 0 40px rgba(240, 193, 90, 0.15);
          overflow: hidden;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .loom-visual:hover {
          transform: translateY(-8px) scale(1.02);
          border-color: var(--accent-gold);
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.8), 0 0 50px rgba(240, 193, 90, 0.35);
        }

        .weave-background {
          position: absolute;
          inset: 0;
          background-image: radial-gradient(rgba(240, 193, 90, 0.05) 1px, transparent 0);
          background-size: 16px 16px;
        }

        /* Spinning Digital Jacquard Crest */
        .jacquard-crest {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          display: flex;
          align-items: center;
          justify-content: center;
          width: 120px;
          height: 120px;
          pointer-events: none;
          z-index: 5;
        }

        .crest-ring {
          position: absolute;
          border-radius: 50%;
          border: 1px double rgba(240, 193, 90, 0.25);
          transition: all 0.8s ease;
        }

        .ring-1 {
          width: 120px;
          height: 120px;
          border-style: dashed;
          animation: spin-slow 25s linear infinite;
        }

        .ring-2 {
          width: 90px;
          height: 90px;
          border-color: rgba(157, 92, 242, 0.3);
          animation: spin-slow 15s linear infinite reverse;
        }

        .ring-3 {
          width: 60px;
          height: 60px;
          border-style: dotted;
          animation: spin-slow 8s linear infinite;
        }

        .crest-icon {
          color: var(--accent-gold);
          filter: drop-shadow(0 0 10px rgba(240, 193, 90, 0.4));
          opacity: 0.85;
          animation: pulse-slow 3s ease-in-out infinite;
        }

        @keyframes pulse-slow {
          0%, 100% { transform: scale(1); opacity: 0.7; }
          50% { transform: scale(1.1); opacity: 1; }
        }

        /* Glowing Silk Overlay */
        .fabric-shimmer {
          position: absolute;
          bottom: -40px;
          left: -40px;
          width: 250px;
          height: 200px;
          background: linear-gradient(135deg, rgba(157, 92, 242, 0.15) 0%, rgba(240, 193, 90, 0.3) 100%), url('/hero_fabric.png') no-repeat center/cover;
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          border: 1px solid rgba(255, 255, 255, 0.15);
          transform: rotate(15deg);
          border-radius: 12px;
          box-shadow: 0 10px 35px rgba(0,0,0,0.4);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 24px;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .loom-visual:hover .fabric-shimmer {
          transform: rotate(12deg) translate(5px, -5px);
          box-shadow: 0 15px 45px rgba(0,0,0,0.6);
        }

        .fabric-label {
          transform: rotate(-15deg);
          margin-top: auto;
        }

        .label-title {
          font-family: var(--font-serif);
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--accent-gold);
          display: block;
        }

        .label-code {
          font-size: 0.75rem;
          color: var(--text-muted);
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        @media (max-width: 992px) {
          .hero-container {
            grid-template-columns: 1fr;
            gap: 40px;
            text-align: center;
          }
          .hero-content {
            margin: 0 auto;
          }
          .hero-actions {
            justify-content: center;
          }
          .hero-visual {
            height: 350px;
          }
          .loom-visual {
            max-width: 320px;
          }
        }

        @media (max-width: 480px) {
          .fabric-shimmer {
            width: 180px;
            height: 140px;
            bottom: -20px;
            left: -20px;
            padding: 16px;
          }
          .fabric-label {
            transform: rotate(-15deg);
          }
          .label-title {
            font-size: 0.95rem;
          }
          .label-code {
            font-size: 0.65rem;
          }
        }
      `}</style>
    </section>
  );
}
