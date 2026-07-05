import React, { useState, useMemo } from 'react';
import { Calculator, Calendar, MapPin, ListChecks, HelpCircle } from 'lucide-react';

export default function SourcingPlanner() {
  const [category, setCategory] = useState('sarees');
  const [volume, setVolume] = useState('medium');
  const [fabricBase, setFabricBase] = useState('poly-georgette');

  const plannerResult = useMemo(() => {
    // Determine recommended markets
    let markets = [];
    if (category === 'sarees') {
      markets = ["Surat Textile Market (STM)", "Millennium Market", "Bombay Market"];
    } else if (category === 'suits') {
      markets = ["Millennium Market", "Avadh Textile Market", "Japan Market"];
    } else if (category === 'laces') {
      markets = ["Radhe Market", "Ring Road Gulli Markets"];
    } else if (category === 'raw') {
      markets = ["Avadh Textile Market", "Sachin GIDC direct units", "Pandesara GIDC brokers"];
    } else if (category === 'digital') {
      markets = ["Pandesara industrial plots", "Millennium Market designer offices"];
    }

    // Determine estimated duration in Surat
    let duration = "2 Days";
    if (volume === 'small') {
      duration = "2 Days (Focus on off-the-shelf catalogs)";
    } else if (volume === 'medium') {
      duration = "3 - 4 Days (Requires dye batch approvals)";
    } else if (volume === 'large') {
      duration = "5 - 7 Days (Includes loom setup time & GIDC inspection)";
    }

    // Determine price estimates (INR)
    let priceRange = "";
    if (fabricBase === 'poly-georgette') {
      priceRange = "₹35 - ₹75 per meter";
    } else if (fabricBase === 'nylon-crepe') {
      priceRange = "₹55 - ₹110 per meter";
    } else if (fabricBase === 'silk-jacquard') {
      priceRange = "₹120 - ₹280 per meter";
    } else if (fabricBase === 'cotton-blend') {
      priceRange = "₹45 - ₹95 per meter";
    }

    // Custom sourcing guidelines
    let guidelines = [];
    if (volume === 'small') {
      guidelines = [
        "No custom weaving is possible at this volume. Focus on purchasing ready catalog goods.",
        "Cash is highly preferred in Ring Road retail-wholesale counters.",
        "Buy samples directly on-the-spot rather than waiting for shipping."
      ];
    } else if (volume === 'medium') {
      guidelines = [
        "You can request custom dye colors if you buy minimum 500m per color shade.",
        "Request full width fabric samples (1-meter cuts) before confirming order.",
        "Average printing process takes 7-10 days. Budget shipping times accordingly."
      ];
    } else if (volume === 'large') {
      guidelines = [
        "Highly recommended to hire a local 'Adatiya' (sourcing broker) for a 1-2% commission to handle transport, logistics, and grade-checks.",
        "Loom weaving contract should specify maximum allowed fabric defects per 100 meters.",
        "Negotiate on credit terms: 30% advance, balance on delivery at transport hub is standard for first-time buyers."
      ];
    }

    return {
      markets,
      duration,
      priceRange,
      guidelines
    };
  }, [category, volume, fabricBase]);

  return (
    <section id="sourcing" className="section sourcing-section">
      <div className="bg-glow-orb orb-sourcing"></div>
      
      <div className="container">
        <h2 className="section-title">Sourcing & Trip Planner</h2>
        <p className="section-subtitle">
          Input your business requirements to calculate your target wholesale hubs, estimated fabric costs, and visit roadmap.
        </p>

        <div className="planner-grid">
          {/* Inputs Section */}
          <div className="planner-inputs-panel glass-panel">
            <h3 className="planner-panel-title">Sourcing Requirements</h3>

            <div className="input-group">
              <label className="input-label">Product Category</label>
              <select 
                value={category} 
                onChange={(e) => setCategory(e.target.value)}
                className="planner-select"
              >
                <option value="sarees">Polyester & Art Silk Sarees</option>
                <option value="suits">Salwar Suits & Dress Materials</option>
                <option value="laces">Embroidery Laces & Trims</option>
                <option value="raw">Raw Weaves (Grey Fabric rolls)</option>
                <option value="digital">Custom Digital Prints (Designer)</option>
              </select>
            </div>

            <div className="input-group">
              <label className="input-label">Sourcing Volume</label>
              <div className="radio-buttons-grid">
                <button
                  type="button"
                  className={`radio-btn ${volume === 'small' ? 'active' : ''}`}
                  onClick={() => setVolume('small')}
                >
                  <span className="radio-title">Boutique</span>
                  <span className="radio-subtitle">under 500m / 100pcs</span>
                </button>
                <button
                  type="button"
                  className={`radio-btn ${volume === 'medium' ? 'active' : ''}`}
                  onClick={() => setVolume('medium')}
                >
                  <span className="radio-title">Retailer</span>
                  <span className="radio-subtitle">500m - 5000m</span>
                </button>
                <button
                  type="button"
                  className={`radio-btn ${volume === 'large' ? 'active' : ''}`}
                  onClick={() => setVolume('large')}
                >
                  <span className="radio-title">Enterprise</span>
                  <span className="radio-subtitle">5000m+ / Bulk Container</span>
                </button>
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">Target Fabric Base</label>
              <select 
                value={fabricBase} 
                onChange={(e) => setFabricBase(e.target.value)}
                className="planner-select"
              >
                <option value="poly-georgette">Polyester Georgette / Chiffon</option>
                <option value="nylon-crepe">High-Twist Nylon Crepe</option>
                <option value="silk-jacquard">Heavy Art Silk Jacquard</option>
                <option value="cotton-blend">Viscose / Cotton Blend</option>
              </select>
            </div>
          </div>

          {/* Outputs Section */}
          <div className="planner-results-panel glass-panel animate-fade-in-up">
            <h3 className="planner-panel-title text-gold">Sourcing Roadmap</h3>

            <div className="results-list">
              <div className="result-item">
                <MapPin className="result-icon text-gold" size={20} />
                <div>
                  <span className="result-header">Target Markets to Visit</span>
                  <div className="market-chips">
                    {plannerResult.markets.map(m => (
                      <span key={m} className="market-chip">{m}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="result-item">
                <Calendar className="result-icon text-gold" size={20} />
                <div>
                  <span className="result-header">Recommended Visit Duration</span>
                  <p className="result-value">{plannerResult.duration}</p>
                </div>
              </div>

              <div className="result-item">
                <Calculator className="result-icon text-gold" size={20} />
                <div>
                  <span className="result-header">Estimated Fabric Base Cost</span>
                  <p className="result-value text-gold">{plannerResult.priceRange}</p>
                  <span className="helper-text">*Excludes dyeing, embroidery, & transport taxes</span>
                </div>
              </div>

              <div className="result-item">
                <ListChecks className="result-icon text-gold" size={20} />
                <div>
                  <span className="result-header">Crucial Broker & Quality Guidelines</span>
                  <ul className="guidelines-list">
                    {plannerResult.guidelines.map((g, idx) => (
                      <li key={idx}>{g}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .sourcing-section {
          background: #0c090f;
        }

        .orb-sourcing {
          width: 500px;
          height: 500px;
          background: var(--accent-purple);
          opacity: 0.04 !important;
          top: 20%;
          right: -150px;
        }

        .planner-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          margin-top: 40px;
        }

        @media (max-width: 992px) {
          .planner-grid {
            grid-template-columns: 1fr;
          }
        }

        .planner-inputs-panel, .planner-results-panel {
          padding: 40px;
        }

        .planner-panel-title {
          font-size: 1.6rem;
          margin-bottom: 30px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          padding-bottom: 12px;
        }

        .input-group {
          margin-bottom: 28px;
        }

        .input-group:last-child {
          margin-bottom: 0;
        }

        .input-label {
          display: block;
          font-family: var(--font-sans);
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--accent-gold);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 10px;
        }

        .planner-select {
          width: 100%;
          padding: 14px;
          background: rgba(0, 0, 0, 0.2);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          color: var(--text-light);
          font-family: var(--font-sans);
          font-size: 0.95rem;
          cursor: pointer;
          transition: all 0.3s;
        }

        .planner-select:focus {
          outline: none;
          border-color: var(--accent-gold);
        }

        .radio-buttons-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
          gap: 12px;
        }

        .radio-btn {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          padding: 16px 12px;
          border-radius: 8px;
          cursor: pointer;
          text-align: center;
          display: flex;
          flex-direction: column;
          gap: 4px;
          transition: all 0.3s;
        }

        .radio-btn:hover {
          border-color: rgba(240, 193, 90, 0.3);
          background: rgba(255, 255, 255, 0.05);
        }

        .radio-btn.active {
          background: rgba(240, 193, 90, 0.05);
          border-color: var(--accent-gold);
          box-shadow: 0 0 15px rgba(240, 193, 90, 0.1);
        }

        .radio-title {
          font-family: var(--font-sans);
          font-weight: 700;
          font-size: 0.95rem;
          color: var(--text-light);
        }

        .radio-btn.active .radio-title {
          color: var(--accent-gold);
        }

        .radio-subtitle {
          font-family: var(--font-sans);
          font-size: 0.7rem;
          color: var(--text-muted);
        }

        /* Results Panel styling */
        .results-list {
          display: flex;
          flex-direction: column;
          gap: 30px;
        }

        .result-item {
          display: flex;
          gap: 20px;
          align-items: start;
        }

        .result-icon {
          flex-shrink: 0;
          margin-top: 2px;
        }

        .result-header {
          display: block;
          font-family: var(--font-sans);
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 6px;
        }

        .result-value {
          font-size: 1.2rem;
          font-weight: 600;
        }

        .market-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 6px;
        }

        .market-chip {
          background: rgba(157, 92, 242, 0.1);
          border: 1px solid rgba(157, 92, 242, 0.25);
          color: var(--text-light);
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 500;
        }

        .helper-text {
          font-size: 0.7rem;
          color: var(--text-muted);
          font-style: italic;
          display: block;
          margin-top: 4px;
        }

        .guidelines-list {
          padding-left: 18px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: 6px;
        }

        .guidelines-list li {
          font-size: 0.9rem;
          color: var(--text-muted);
          line-height: 1.5;
        }

        @media (max-width: 600px) {
          .planner-inputs-panel, .planner-results-panel {
            padding: 24px;
          }
          .radio-buttons-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
