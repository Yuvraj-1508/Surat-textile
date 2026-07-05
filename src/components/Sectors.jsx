import React, { useState } from 'react';
import { Layers, Disc, Hammer, Sparkles, X, Info } from 'lucide-react';

export default function Sectors() {
  const [selectedSector, setSelectedSector] = useState(null);

  const sectors = [
    {
      id: "synthetic",
      title: "Synthetic Georgette & Crepe",
      icon: <Layers size={32} />,
      shortDesc: "High-twist polyester fabrics that form the base of India's daily sarees and salwar suits.",
      longDesc: "Surat is the undisputed king of synthetic filament fabrics. By weaving high-twist polyester yarns, mills produce georgette, chiffon, crepe, and satin that mimic the drape of pure silk at a fraction of the cost. These fabrics undergo rigorous heat-setting and weight-reduction processes to achieve their trademark softness and fluidity.",
      specs: {
        yarnType: "Polyester Filament Yarn (75D, 80D, 150D)",
        loomsUsed: "Water Jet Looms, High-Speed Rapier Looms",
        processing: "Weight Reduction (Alkali treatment), Heat Setting",
        applications: "Sarees, Dress Materials, Kurtas, Western Wear"
      }
    },
    {
      id: "jari",
      title: "Traditional Zari & Embroidery",
      icon: <Hammer size={32} />,
      shortDesc: "The ancient art of gold and silver thread work, now automated with massive multi-head machines.",
      longDesc: "The Jari industry in Surat is a designated GI (Geographical Indication) craft. While historical zari was made of pure gold, modern zari uses electroplated metallic films. Surat's embroidery industry embellishes raw fabrics with intricate patterns using computerized multi-head embroidery machines, adding heavy value to bridal wear.",
      specs: {
        yarnType: "Metallic yarn (Kasab), Silk / Polyester core",
        loomsUsed: "Computerized Multi-head Embroidery, Zari drawing machines",
        processing: "Metallic coating, winding, sequin attachment",
        applications: "Bridal Sarees, Lehenga Borders, Sherwanis, Laces"
      }
    },
    {
      id: "jacquard",
      title: "Jacquard & Brocades",
      icon: <Disc size={32} />,
      shortDesc: "Complex woven patterns directly integrated into the fabric structures using computerized controls.",
      longDesc: "Surat's weaver community has advanced from punch-cards to digital computerized jacquard machines. This sector produces thick, heavy fabrics like brocades, brasso, and jacquards, where patterns are created using multi-colored warp and weft movements. It represents the pinnacle of structural fabric design in the city.",
      specs: {
        yarnType: "High-denier polyester, viscous, rayon, gold thread",
        loomsUsed: "Electronic Jacquard Looms, Rapier Jacquards",
        processing: "Weft-selector adjustments, pre-dyeing yarns",
        applications: "Banquets, Heavy Sherwanis, Cushion Covers, Luxury Suits"
      }
    },
    {
      id: "digital",
      title: "Digital Textile Printing",
      icon: <Sparkles size={32} />,
      shortDesc: "High-resolution digital ink sprays that enable rapid design iterations and unlimited color palettes.",
      longDesc: "As fashion cycles shortened, Surat emerged as a leader in digital printing. Moving away from rotary screen carving, digital printing houses use industrial piezo-electric inkjet heads to spray reactive, disperse, or pigment inks directly onto fabrics. This allows instant sample printing, zero water waste in pattern setups, and infinite details.",
      specs: {
        yarnType: "Pre-treated Polyester, Cotton, Viscose Crepes",
        loomsUsed: "Industrial Digital Inkjet Printers (KeraJet, Reggiani)",
        processing: "Pre-padding, Steam curing, Washing",
        applications: "High-fashion Tunics, Designer Sarees, Export Garments"
      }
    }
  ];

  return (
    <section id="sectors" className="section sectors-section">
      <div className="bg-glow-orb orb-sectors"></div>
      
      <div className="container">
        <h2 className="section-title">Key Textile Sectors</h2>
        <p className="section-subtitle">
          Discover the primary industrial specialties that drive the massive output of Surat's textile ecosystem.
        </p>

        <div className="sectors-grid">
          {sectors.map((sector) => (
            <div key={sector.id} className="sector-card glass-panel">
              <div className="sector-icon-box text-gold">
                {sector.icon}
              </div>
              <h3 className="sector-title">{sector.title}</h3>
              <p className="sector-desc">{sector.shortDesc}</p>
              
              <button 
                className="btn btn-secondary sector-info-btn"
                onClick={() => setSelectedSector(sector)}
              >
                <Info size={16} />
                <span>Technical Specifications</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Specification Modal */}
      {selectedSector && (
        <div className="modal-overlay" onClick={() => setSelectedSector(null)}>
          <div className="modal-content glass-panel animate-fade-in-up" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedSector(null)}>
              <X size={20} />
            </button>
            
            <div className="modal-header">
              <div className="modal-icon-box text-gold">{selectedSector.icon}</div>
              <div>
                <h3 className="modal-title">{selectedSector.title}</h3>
                <span className="modal-subtitle">Technical Details</span>
              </div>
            </div>

            <div className="modal-body">
              <p className="modal-description">{selectedSector.longDesc}</p>
              
              <div className="specs-table-container">
                <table className="specs-table">
                  <tbody>
                    <tr>
                      <td className="spec-label">Common Yarn Type</td>
                      <td className="spec-val">{selectedSector.specs.yarnType}</td>
                    </tr>
                    <tr>
                      <td className="spec-label">Machinery Deployed</td>
                      <td className="spec-val">{selectedSector.specs.loomsUsed}</td>
                    </tr>
                    <tr>
                      <td className="spec-label">Processing Method</td>
                      <td className="spec-val">{selectedSector.specs.processing}</td>
                    </tr>
                    <tr>
                      <td className="spec-label">Key Applications</td>
                      <td className="spec-val">{selectedSector.specs.applications}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .sectors-section {
          background: #0b090e;
        }

        .orb-sectors {
          width: 500px;
          height: 500px;
          background: var(--accent-gold);
          opacity: 0.04 !important;
          top: 30%;
          right: -150px;
        }

        .sectors-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 30px;
          margin-top: 40px;
        }

        .sector-card {
          padding: 40px 30px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          justify-content: space-between;
          min-height: 380px;
        }

        .sector-icon-box {
          background: rgba(240, 193, 90, 0.06);
          border: 1px solid rgba(240, 193, 90, 0.15);
          width: 70px;
          height: 70px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 24px;
          box-shadow: 0 0 15px rgba(240, 193, 90, 0.1);
        }

        .sector-title {
          font-size: 1.4rem;
          margin-bottom: 12px;
          line-height: 1.3;
        }

        .sector-desc {
          color: var(--text-muted);
          font-size: 0.95rem;
          margin-bottom: 30px;
          line-height: 1.6;
        }

        .sector-info-btn {
          width: 100%;
          justify-content: center;
          padding: 10px 16px;
          font-size: 0.85rem;
        }

        /* Modal Styles */
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(7, 5, 9, 0.85);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          z-index: 1100;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          overflow-y: auto;
        }

        .modal-content {
          width: 100%;
          max-width: 600px;
          max-height: calc(100vh - 48px);
          overflow-y: auto;
          padding: 40px;
          position: relative;
          background: #14101b !important;
          border: 1px solid rgba(240, 193, 90, 0.25) !important;
          box-shadow: 0 30px 60px rgba(0,0,0,0.6), 0 0 40px rgba(157,92,242,0.15) !important;
        }

        .modal-close {
          position: absolute;
          top: 20px;
          right: 20px;
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          transition: color 0.3s;
        }

        .modal-close:hover {
          color: var(--accent-gold);
        }

        .modal-header {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 24px;
        }

        .modal-icon-box {
          background: rgba(240, 193, 90, 0.1);
          width: 60px;
          height: 60px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .modal-title {
          font-size: 1.8rem;
          line-height: 1.2;
        }

        .modal-subtitle {
          font-size: 0.8rem;
          color: var(--accent-gold);
          text-transform: uppercase;
          letter-spacing: 1px;
          font-weight: 700;
        }

        .modal-description {
          color: var(--text-muted);
          margin-bottom: 24px;
          line-height: 1.6;
        }

        .specs-table-container {
          background: rgba(0, 0, 0, 0.2);
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.05);
          overflow: hidden;
        }

        .specs-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .specs-table td {
          padding: 14px 18px;
          font-size: 0.9rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .specs-table tr:last-child td {
          border-bottom: none;
        }

        .spec-label {
          color: var(--accent-gold);
          font-weight: 600;
          width: 35%;
        }

        .spec-val {
          color: var(--text-light);
        }

        @media (max-width: 600px) {
          .modal-content {
            padding: 24px;
          }
          .modal-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }
          .modal-title {
            font-size: 1.4rem;
          }
        }
      `}</style>
    </section>
  );
}
