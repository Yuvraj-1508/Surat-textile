import React, { useState, useMemo } from 'react';
import { Search, MapPin, Tag, Clock, ArrowUpRight } from 'lucide-react';

export default function MarketExplorer() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeArea, setActiveArea] = useState('All');

  const markets = [
    {
      name: "Surat Textile Market (STM)",
      area: "Ring Road",
      specialty: "Traditional Sarees, Synthetic Fabrics, Dress Materials",
      timing: "10:30 AM - 8:30 PM (Closed Sundays)",
      tip: "The historic mother-market of Surat. Best for high-volume bulk orders of synthetic printed sarees.",
      crowdLevel: "Very High",
      established: "1970s"
    },
    {
      name: "Millennium Textile Market (MTM)",
      area: "Ring Road",
      specialty: "Lehengas, Designer Salwar Suits, Fancy Laces",
      timing: "11:00 AM - 9:00 PM (Closed Sundays)",
      tip: "A highly modern, air-conditioned multi-story complex. Excellent for premium designer catalog collections.",
      crowdLevel: "High",
      established: "2000"
    },
    {
      name: "Avadh Textile Market",
      area: "Sahara Gate",
      specialty: "Raw Fabrics, Grey Fabric trading, Dupattas, Dress Materials",
      timing: "10:30 AM - 8:30 PM (Closed Sundays)",
      tip: "One of the largest modern structures with thousands of shops. Ideal for sourcing unstitched raw synthetic runs.",
      crowdLevel: "High",
      established: "2015"
    },
    {
      name: "Bombay Market",
      area: "Umarwada",
      specialty: "Retail & Wholesale Designer Kurtis, Bridal Wear, Wedding Dress Materials",
      timing: "11:00 AM - 9:30 PM (Open all days, Sundays half-day)",
      tip: "Combines wholesale and high-end retail. Perfect if you need boutique-level curated garments rather than raw rolls.",
      crowdLevel: "Extreme (Evenings)",
      established: "1980s"
    },
    {
      name: "Radhe Market",
      area: "Ring Road",
      specialty: "Embroidery borders, Designer Laces, Borders & Patches",
      timing: "10:30 AM - 8:30 PM (Closed Sundays)",
      tip: "Surat's primary hub for garment trims. Dress designers come here to source custom metallic/zari borders.",
      crowdLevel: "Medium",
      established: "1995"
    },
    {
      name: "Japan Market",
      area: "Ring Road",
      specialty: "Imported synthetic blends, brocades, fancy dress materials",
      timing: "11:00 AM - 8:30 PM (Closed Sundays)",
      tip: "Focuses on high-fashion fabrics, satin back crepe, and polyester-silk blends. Excellent for high-end boutique supplies.",
      crowdLevel: "Medium",
      established: "1990s"
    }
  ];

  // Unique areas list
  const areas = ['All', 'Ring Road', 'Sahara Gate', 'Umarwada'];

  // Filtered markets
  const filteredMarkets = useMemo(() => {
    return markets.filter(market => {
      const matchesSearch = 
        market.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        market.specialty.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesArea = activeArea === 'All' || market.area === activeArea;
      
      return matchesSearch && matchesArea;
    });
  }, [searchTerm, activeArea]);

  return (
    <section id="markets" className="section markets-section">
      <div className="bg-glow-orb orb-markets"></div>
      
      <div className="container">
        <h2 className="section-title">Wholesale Markets Explorer</h2>
        <p className="section-subtitle">
          Search and filter through Surat's legendary wholesale zones to plan your inventory sourcing trip.
        </p>

        {/* Filter controls */}
        <div className="markets-filters-bar glass-panel">
          <div className="search-box-wrapper">
            <Search className="search-icon text-gold" size={18} />
            <input 
              type="text" 
              placeholder="Search by market name, fabric type (e.g. Sarees, laces)..." 
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="area-tabs">
            {areas.map(area => (
              <button
                key={area}
                className={`area-tab-btn ${activeArea === area ? 'active' : ''}`}
                onClick={() => setActiveArea(area)}
              >
                {area}
              </button>
            ))}
          </div>
        </div>

        {/* Results grid */}
        <div className="markets-grid">
          {filteredMarkets.length > 0 ? (
            filteredMarkets.map((market, idx) => (
              <div key={idx} className="market-card glass-panel animate-fade-in-up" style={{ '--delay': `${idx * 0.05}s` }}>
                <div className="market-card-header">
                  <h3 className="market-name">{market.name}</h3>
                  <span className="market-est">{market.established}</span>
                </div>
                
                <div className="market-details">
                  <div className="detail-item">
                    <MapPin size={16} className="text-gold flex-shrink-0" />
                    <span>{market.area}, Surat</span>
                  </div>
                  
                  <div className="detail-item">
                    <Tag size={16} className="text-gold flex-shrink-0" />
                    <span className="specialty-tags">{market.specialty}</span>
                  </div>

                  <div className="detail-item">
                    <Clock size={16} className="text-gold flex-shrink-0" />
                    <span>{market.timing}</span>
                  </div>
                </div>

                <div className="market-tip-box">
                  <span className="tip-label">SOURCING ADVICE:</span>
                  <p className="tip-text">{market.tip}</p>
                </div>

                <div className="market-footer">
                  <div className="badge-crowd">
                    <span>Traffic: <b>{market.crowdLevel}</b></span>
                  </div>
                  <a href="#contact" className="market-inquiry-link">
                    <span>Inquire suppliers</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            ))
          ) : (
            <div className="no-results glass-panel">
              <h3>No markets found</h3>
              <p>Try clearing your filters or search term to browse all textile markets.</p>
              <button 
                className="btn btn-secondary btn-sm-custom"
                onClick={() => { setSearchTerm(''); setActiveArea('All'); }}
              >
                Reset Search
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .markets-section {
          background: #0d0a11;
        }

        .orb-markets {
          width: 500px;
          height: 500px;
          background: var(--accent-purple);
          opacity: 0.04 !important;
          bottom: 10%;
          left: -150px;
        }

        .markets-filters-bar {
          display: flex;
          flex-direction: column;
          gap: 20px;
          padding: 24px;
          margin-bottom: 40px;
          border-color: rgba(240, 193, 90, 0.1) !important;
          box-shadow: none !important;
        }

        @media (min-width: 768px) {
          .markets-filters-bar {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
          }
        }

        .search-box-wrapper {
          position: relative;
          flex-grow: 1;
          max-width: 500px;
          width: 100%;
        }

        .search-icon {
          position: absolute;
          left: 16px;
          top: 50%;
          transform: translateY(-50%);
          pointer-events: none;
        }

        .search-input {
          width: 100%;
          padding: 12px 16px 12px 48px;
          background: rgba(0, 0, 0, 0.2);
          border: 1px solid var(--border-color);
          border-radius: 30px;
          color: var(--text-light);
          font-family: var(--font-sans);
          font-size: 0.95rem;
          transition: all 0.3s;
        }

        .search-input:focus {
          outline: none;
          border-color: var(--accent-gold);
          box-shadow: 0 0 10px rgba(240, 193, 90, 0.15);
        }

        .area-tabs {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .area-tab-btn {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          color: var(--text-muted);
          padding: 8px 18px;
          border-radius: 20px;
          font-family: var(--font-sans);
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
        }

        .area-tab-btn:hover {
          border-color: rgba(240, 193, 90, 0.3);
          color: var(--text-light);
        }

        .area-tab-btn.active {
          background: rgba(240, 193, 90, 0.1);
          border-color: var(--accent-gold);
          color: var(--accent-gold);
        }

        .markets-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
          gap: 30px;
        }

        .market-card {
          padding: 30px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 380px;
        }

        .market-card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 16px;
          margin-bottom: 20px;
        }

        .market-name {
          font-size: 1.35rem;
          line-height: 1.3;
        }

        .market-est {
          font-family: var(--font-sans);
          font-size: 0.75rem;
          color: var(--text-muted);
          background: rgba(255, 255, 255, 0.05);
          padding: 3px 8px;
          border-radius: 4px;
        }

        .market-details {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 20px;
        }

        .detail-item {
          display: flex;
          gap: 12px;
          font-size: 0.9rem;
          color: var(--text-muted);
          align-items: center;
        }

        .specialty-tags {
          color: var(--text-light);
        }

        .market-tip-box {
          background: rgba(0, 0, 0, 0.15);
          border-left: 2px solid var(--accent-purple);
          padding: 12px 16px;
          border-radius: 0 6px 6px 0;
          margin-bottom: 24px;
        }

        .tip-label {
          display: block;
          font-size: 0.7rem;
          font-weight: 700;
          color: var(--accent-purple);
          letter-spacing: 0.5px;
          margin-bottom: 4px;
        }

        .tip-text {
          font-size: 0.85rem;
          color: var(--text-muted);
          line-height: 1.5;
        }

        .market-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding-top: 16px;
        }

        .badge-crowd {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .market-inquiry-link {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          color: var(--accent-gold);
          text-decoration: none;
          font-size: 0.85rem;
          font-weight: 600;
          transition: all 0.3s;
        }

        .market-inquiry-link:hover {
          color: #fff;
          transform: translateX(3px);
        }

        .no-results {
          grid-column: 1 / -1;
          padding: 60px 40px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }

        .flex-shrink-0 {
          flex-shrink: 0;
        }
      `}</style>
    </section>
  );
}
