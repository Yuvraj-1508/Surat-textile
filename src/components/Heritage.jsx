import React, { useState } from 'react';
import { Landmark, Compass, Shield, Zap, Sparkles } from 'lucide-react';

export default function Heritage() {
  const [activeEra, setActiveEra] = useState(0);

  const eras = [
    {
      year: "1500s - 1600s",
      title: "The Mughal Port Trade",
      icon: <Compass size={24} />,
      badge: "Global Gateway",
      description: "Surat was the premier port of the Mughal Empire. Merchants from Europe, Arabia, and Persia sailed to Surat to buy its famous textiles, particularly handwoven silks and printed calicos. Surat acted as India's golden gateway for textile exports.",
      fact: "Surat's fabrics were so highly valued that they were traded directly for spice and gold in Sumatra and Europe."
    },
    {
      year: "1700s - 1800s",
      title: "Gold & Silver Jari Craft",
      icon: <Landmark size={24} />,
      badge: "Royal Patronage",
      description: "During this era, Surat became synonymous with 'Zari'—the exquisite craft of drawing gold and silver threads to weave into fine silk sarees. Skilled artisans settled along the Tapi River, creating masterpieces for royal courts across Asia.",
      fact: "Genuine Surat Jari was made by drawing pure silver wire, flattening it, winding it around silk, and electroplating it with real gold."
    },
    {
      year: "1950s - 1970s",
      title: "The Synthetic Revolution",
      icon: <Shield size={24} />,
      badge: "Industrial Shift",
      description: "With the post-independence industrial drive, Surat pivoted. Realizing the massive demand for durable, affordable fabrics, entrepreneurs imported modern power looms and began weaving synthetic filaments like polyester and nylon.",
      fact: "This marked the birth of Surat's modern identity as the 'Synthetic Capital' of India, changing apparel access nationwide."
    },
    {
      year: "1980s - 2000s",
      title: "Mass Scale & GIDC Expansion",
      icon: <Zap size={24} />,
      badge: "Mega Scaling",
      description: "The establishment of industrial zones (GIDC) in Pandesara, Sachin, and Kadodara led to a printing and dyeing explosion. Massive processing houses were set up to handle millions of meters of fabric daily, introducing mechanical screen printing.",
      fact: "During this time, the number of power looms in Surat surged beyond 500,000, running round-the-clock."
    },
    {
      year: "Present Day",
      title: "Digital Weft & Automation",
      icon: <Sparkles size={24} />,
      badge: "Hi-Tech Future",
      description: "Today, Surat is a digital textile titan. The city boasts high-speed water jet looms, computerized jacquards, multi-head embroidery machines, and high-speed digital printing lines, exporting fabrics to over 100 countries.",
      fact: "Surat now produces around 30 million meters of fabric daily and accounts for 90% of India's polyester weaving."
    }
  ];

  return (
    <section id="heritage" className="section heritage-section">
      <div className="bg-glow-orb orb-heritage"></div>
      
      <div className="container">
        <h2 className="section-title">The Heritage of Surat</h2>
        <p className="section-subtitle">
          Trace the remarkable journey of how a medieval port city transformed into a global textile powerhouse.
        </p>

        <div className="heritage-layout">
          {/* Era Navigation list */}
          <div className="era-list">
            {eras.map((era, index) => (
              <button
                key={index}
                className={`era-btn ${activeEra === index ? 'active' : ''}`}
                onClick={() => setActiveEra(index)}
              >
                <div className={`era-btn-icon-wrapper ${activeEra === index ? 'active-icon' : ''}`}>
                  {era.icon}
                </div>
                <div className="era-btn-text">
                  <span className="era-year">{era.year}</span>
                  <span className="era-title-text">{era.title}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Era Display Card */}
          <div key={activeEra} className="era-details-panel glass-panel animate-fade-in-up">
            <div className="panel-header">
              <span className="era-badge">{eras[activeEra].badge}</span>
              <span className="era-detailed-year text-gold">{eras[activeEra].year}</span>
            </div>
            <h3 className="era-detailed-title">{eras[activeEra].title}</h3>
            <p className="era-description">{eras[activeEra].description}</p>
            
            <div className="era-fact-box">
              <span className="fact-label">HISTORICAL FACTS</span>
              <p className="fact-content">{eras[activeEra].fact}</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .heritage-section {
          background: #0e0b12;
        }

        .orb-heritage {
          width: 500px;
          height: 500px;
          background: var(--accent-purple);
          opacity: 0.05 !important;
          top: 20%;
          left: -150px;
        }

        .heritage-layout {
          display: grid;
          grid-template-columns: 1.1fr 1.3fr;
          gap: 40px;
          align-items: start;
          margin-top: 40px;
        }

        .era-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .era-btn {
          display: flex;
          align-items: center;
          gap: 20px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          padding: 18px 24px;
          border-radius: 12px;
          cursor: pointer;
          text-align: left;
          transition: all 0.3s ease;
        }

        .era-btn:hover {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(240, 193, 90, 0.25);
          transform: translateX(6px);
        }

        .era-btn.active {
          background: rgba(240, 193, 90, 0.05);
          border-color: var(--accent-gold);
          box-shadow: 0 0 20px rgba(240, 193, 90, 0.1);
        }

        .era-btn-icon-wrapper {
          color: var(--text-muted);
          background: rgba(255, 255, 255, 0.05);
          width: 48px;
          height: 48px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s;
          flex-shrink: 0;
        }

        .era-btn-icon-wrapper.active-icon {
          color: var(--accent-gold);
          background: rgba(240, 193, 90, 0.15);
          box-shadow: 0 0 10px rgba(240, 193, 90, 0.2);
        }

        .era-btn-text {
          display: flex;
          flex-direction: column;
        }

        .era-year {
          font-family: var(--font-sans);
          font-size: 0.85rem;
          color: var(--accent-gold);
          font-weight: 700;
          letter-spacing: 0.5px;
        }

        .era-title-text {
          font-family: var(--font-serif);
          font-size: 1.15rem;
          color: var(--text-light);
          margin-top: 2px;
        }

        .era-details-panel {
          padding: 40px;
          min-height: 380px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .panel-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }

        .era-badge {
          font-family: var(--font-sans);
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--accent-purple);
          border: 1px solid rgba(157, 92, 242, 0.3);
          padding: 4px 12px;
          border-radius: 20px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .era-detailed-year {
          font-family: var(--font-sans);
          font-weight: 700;
          font-size: 1.1rem;
        }

        .era-detailed-title {
          font-size: 2.2rem;
          margin-bottom: 16px;
          line-height: 1.2;
        }

        .era-description {
          color: var(--text-muted);
          font-size: 1.05rem;
          margin-bottom: 30px;
          line-height: 1.7;
        }

        .era-fact-box {
          background: rgba(255, 255, 255, 0.02);
          border-left: 3px solid var(--accent-gold);
          padding: 16px 20px;
          border-radius: 0 8px 8px 0;
        }

        .fact-label {
          display: block;
          font-family: var(--font-sans);
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--accent-gold);
          letter-spacing: 1px;
          margin-bottom: 6px;
        }

        .fact-content {
          font-family: var(--font-sans);
          font-size: 0.9rem;
          color: var(--text-light);
          font-style: italic;
        }

        @media (max-width: 900px) {
          .heritage-layout {
            grid-template-columns: 1fr;
            gap: 24px;
          }
          .era-list {
            flex-direction: row;
            overflow-x: auto;
            padding: 8px 4px 16px;
            scroll-behavior: smooth;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
          }
          .era-list::-webkit-scrollbar {
            display: none;
          }
          .era-btn {
            flex-shrink: 0;
            padding: 12px 18px;
            gap: 12px;
          }
          .era-btn-icon-wrapper {
            width: 36px;
            height: 36px;
          }
          .era-btn-icon-wrapper svg {
            width: 18px;
            height: 18px;
          }
          .era-title-text {
            font-size: 0.95rem;
          }
          .era-btn:hover {
            transform: none;
          }
        }

        @media (max-width: 600px) {
          .era-details-panel {
            padding: 24px;
            min-height: auto;
          }
          .era-detailed-title {
            font-size: 1.6rem;
          }
          .era-description {
            font-size: 0.95rem;
            margin-bottom: 20px;
          }
        }
      `}</style>
    </section>
  );
}
