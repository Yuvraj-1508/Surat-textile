import React from 'react';
import { Layers, Globe, Mail, Phone, Award } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer-container">
      <div className="container footer-inner">
        <div className="footer-grid">
          {/* Logo and desc */}
          <div className="footer-column-main">
            <div className="footer-logo-group">
              <Layers className="footer-logo-icon text-gold" size={24} />
              <span className="footer-logo-text">Surat<span className="text-gold">Textiles</span></span>
            </div>
            <p className="footer-desc-text">
              The premier information and digital roadmap portal for Surat's massive textile, weaving, and printing GIDC clusters. Connecting global wholesale buyers directly to primary manufacturing directories.
            </p>
            <div className="recognition-badge">
              <Award size={14} className="text-gold" />
              <span>Town of Export Excellence - Ministry of Commerce</span>
            </div>
          </div>

          {/* Quick links */}
          <div className="footer-column">
            <h4 className="footer-title">Explorer Links</h4>
            <ul className="footer-links">
              <li><a href="#heritage">Historical Heritage</a></li>
              <li><a href="#sectors">Weaving Sectors</a></li>
              <li><a href="#markets">Wholesale Markets</a></li>
              <li><a href="#process">Manufacturing Flow</a></li>
              <li><a href="#sourcing">Sourcing Planner</a></li>
            </ul>
          </div>

          {/* Sourcing Hub info */}
          <div className="footer-column">
            <h4 className="footer-title">Industrial Hubs</h4>
            <ul className="footer-links-static">
              <li>Sachin GIDC Area, Surat</li>
              <li>Pandesara GIDC Area, Surat</li>
              <li>Kadodara Dyeing Clusters</li>
              <li>Ring Road Market Zone</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <p className="copyright-text">
            &copy; {new Date().getFullYear()} SuratTextiles Portal. All rights reserved. Created for educational & sourcing guide references.
          </p>
          <div className="footer-socials">
            <a href="#" className="social-icon-link" aria-label="Global Web"><Globe size={18} /></a>
            <a href="mailto:info@surattextiles.org" className="social-icon-link" aria-label="Mail"><Mail size={18} /></a>
            <a href="tel:+912610000000" className="social-icon-link" aria-label="Phone"><Phone size={18} /></a>
          </div>
        </div>
      </div>

      <style>{`
        .footer-container {
          background: #070509;
          border-top: 1px solid rgba(240, 193, 90, 0.1);
          padding: 80px 0 40px;
          position: relative;
          z-index: 10;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr;
          gap: 60px;
          margin-bottom: 60px;
        }

        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }

        .footer-logo-group {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 20px;
        }

        .footer-logo-text {
          font-family: var(--font-serif);
          font-size: 1.4rem;
          font-weight: 700;
          color: var(--text-light);
        }

        .footer-desc-text {
          color: var(--text-muted);
          font-size: 0.9rem;
          line-height: 1.6;
          max-width: 480px;
          margin-bottom: 24px;
        }

        .recognition-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(240, 193, 90, 0.04);
          border: 1px solid rgba(240, 193, 90, 0.1);
          padding: 6px 12px;
          border-radius: 4px;
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .footer-title {
          font-size: 1.1rem;
          margin-bottom: 24px;
          position: relative;
          display: inline-block;
        }

        .footer-title::after {
          content: '';
          display: block;
          width: 30px;
          height: 2px;
          background-color: var(--accent-gold);
          margin-top: 8px;
        }

        .footer-links, .footer-links-static {
          list-style: none;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 12px;
          font-size: 0.9rem;
          color: var(--text-muted);
        }

        .footer-links a {
          color: var(--text-muted);
          text-decoration: none;
          transition: all 0.3s;
        }

        .footer-links a:hover {
          color: var(--accent-gold);
          transform: translateX(4px);
          display: inline-block;
        }

        .footer-links-static li {
          line-height: 1.4;
        }

        /* Bottom copyright bar */
        .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding-top: 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 20px;
        }

        .copyright-text {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .footer-socials {
          display: flex;
          gap: 16px;
        }

        .social-icon-link {
          color: var(--text-muted);
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.05);
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s;
          text-decoration: none;
        }

        .social-icon-link:hover {
          color: var(--accent-gold);
          background: rgba(240, 193, 90, 0.08);
          border-color: rgba(240, 193, 90, 0.25);
          transform: translateY(-2px);
        }

        @media (max-width: 600px) {
          .footer-bottom {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
}
