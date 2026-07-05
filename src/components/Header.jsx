import React, { useState, useEffect } from 'react';
import { Layers, Menu, X, PhoneCall } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Heritage', href: '#heritage' },
    { label: 'Sectors', href: '#sectors' },
    { label: 'Markets', href: '#markets' },
    { label: 'Process', href: '#process' },
    { label: 'Sourcing Tool', href: '#sourcing' },
    { label: 'Industry Stats', href: '#stats' }
  ];

  return (
    <header className={`header-container ${isScrolled ? 'header-scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="#hero" className="logo-group">
          <Layers className="logo-icon" />
          <span className="logo-text">Surat<span className="text-gold">Textiles</span></span>
        </a>

        {/* Desktop Nav */}
        <nav className="desktop-nav">
          {navItems.map((item) => (
            <a key={item.label} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
          <a href="#contact" className="btn btn-primary btn-sm-custom">
            <PhoneCall size={16} />
            <span>Inquire Now</span>
          </a>
        </nav>

        {/* Mobile menu button */}
        <button 
          className="mobile-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-nav-overlay animate-fade-in-up">
          <button 
            className="mobile-menu-close" 
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <X size={24} />
          </button>
          <nav className="mobile-nav">
            {navItems.map((item) => (
              <a 
                key={item.label} 
                href={item.href} 
                className="mobile-nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a 
              href="#contact" 
              className="btn btn-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              <PhoneCall size={18} />
              <span>Inquire Now</span>
            </a>
          </nav>
        </div>
      )}

      <style>{`
        .header-container {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          padding: 24px 0;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          border-bottom: 1px solid transparent;
        }

        .header-scrolled {
          padding: 12px 0;
          background: rgba(13, 11, 17, 0.85);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(240, 193, 90, 0.15);
        }

        .header-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .logo-group {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
        }

        .logo-icon {
          color: var(--accent-gold);
          width: 28px;
          height: 28px;
          filter: drop-shadow(0 0 8px rgba(240, 193, 90, 0.3));
        }

        .logo-text {
          font-family: var(--font-serif);
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-light);
          letter-spacing: 0.5px;
        }

        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 32px;
        }

        .nav-link {
          font-family: var(--font-sans);
          font-size: 0.95rem;
          font-weight: 500;
          color: var(--text-muted);
          text-decoration: none;
          position: relative;
          transition: color 0.3s ease;
          padding: 8px 0;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background-color: var(--accent-gold);
          transition: width 0.3s ease;
        }

        .nav-link:hover {
          color: var(--text-light);
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .btn-sm-custom {
          padding: 8px 20px !important;
          font-size: 0.85rem !important;
        }

        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          color: var(--text-light);
          cursor: pointer;
        }

        .mobile-nav-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(7, 5, 9, 0.98);
          backdrop-filter: blur(20px);
          z-index: 999;
          display: flex;
          flex-direction: column;
          align-items: center;
          overflow-y: auto;
          padding: 100px 24px 40px;
        }

        .mobile-nav {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 28px;
          width: 100%;
          padding: 20px;
          margin: auto 0;
        }

        .mobile-menu-close {
          position: absolute;
          top: 24px;
          right: 24px;
          background: none;
          border: none;
          color: var(--text-light);
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          z-index: 1001;
        }

        .mobile-menu-close:hover {
          color: var(--accent-gold);
          background: rgba(240, 193, 90, 0.08);
          border-color: rgba(240, 193, 90, 0.25);
        }

        .mobile-nav-link {
          font-size: 1.4rem;
          font-family: var(--font-serif);
          color: var(--text-light);
          text-decoration: none;
          transition: color 0.3s;
        }

        .mobile-nav-link:hover {
          color: var(--accent-gold);
        }

        @media (max-width: 900px) {
          .desktop-nav {
            display: none;
          }
          .mobile-toggle {
            display: block;
          }
        }
      `}</style>
    </header>
  );
}
