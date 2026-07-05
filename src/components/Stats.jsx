import React from 'react';
import { TrendingUp, Layers, Cpu, Users } from 'lucide-react';

export default function Stats() {
  const statistics = [
    {
      metric: "40%+",
      label: "National Synthetic Share",
      desc: "Four out of every ten man-made fiber garments in India originate from Surat's looms.",
      icon: <TrendingUp size={24} />
    },
    {
      metric: "80 Million",
      label: "Meters Manufactured Daily",
      desc: "Massive printing and processing capacity running round-the-clock across GIDC clusters.",
      icon: <Layers size={24} />
    },
    {
      metric: "800,000+",
      label: "Active Power Looms",
      desc: "Comprising high-speed water jet, rapier, shuttleless, and traditional power looms.",
      icon: <Cpu size={24} />
    },
    {
      metric: "100,000+",
      label: "Wholesale Traders",
      desc: "Distributing finished sarees, dress materials, and fabric rolls worldwide.",
      icon: <Users size={24} />
    }
  ];

  return (
    <section id="stats" className="section stats-section">
      <div className="bg-grid"></div>
      
      <div className="container stats-container">
        <h2 className="section-title">Surat by the Numbers</h2>
        <p className="section-subtitle">
          A glimpse into the sheer industrial output and commercial capacity of India's textile capital.
        </p>

        <div className="stats-grid">
          {statistics.map((stat, index) => (
            <div key={index} className="stat-card glass-panel animate-fade-in-up" style={{ '--delay': `${index * 0.1}s` }}>
              <div className="stat-icon-wrapper text-gold">
                {stat.icon}
              </div>
              <span className="stat-metric gradient-text-gold">{stat.metric}</span>
              <span className="stat-label">{stat.label}</span>
              <p className="stat-desc">{stat.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .stats-section {
          background: linear-gradient(180deg, #0c090f 0%, #08060a 100%);
          overflow: hidden;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 30px;
          margin-top: 40px;
          position: relative;
          z-index: 10;
        }

        .stat-card {
          padding: 40px 30px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          border-color: rgba(240, 193, 90, 0.08) !important;
        }

        .stat-icon-wrapper {
          background: rgba(240, 193, 90, 0.05);
          width: 54px;
          height: 54px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
          border: 1px solid rgba(240, 193, 90, 0.15);
        }

        .stat-metric {
          font-family: var(--font-serif);
          font-size: 2.8rem;
          font-weight: 700;
          line-height: 1.1;
          margin-bottom: 8px;
        }

        .stat-label {
          font-family: var(--font-sans);
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-light);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 12px;
        }

        .stat-desc {
          color: var(--text-muted);
          font-size: 0.85rem;
          line-height: 1.6;
        }
      `}</style>
    </section>
  );
}
