import React, { useState } from 'react';
import { Send, CheckCircle2, ShieldCheck, Mail, Building } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    category: 'sarees',
    details: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.details) {
      alert("Please fill out all required fields.");
      return;
    }
    setLoading(true);
    
    // Simulate API request
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="bg-glow-orb orb-contact"></div>
      
      <div className="container contact-container">
        <h2 className="section-title">Sourcing Inquiry Portal</h2>
        <p className="section-subtitle">
          Are you looking to buy bulk textiles from Surat? Submit your specifications and receive quotes from certified manufacturer directories.
        </p>

        <div className="contact-grid">
          {/* Sourcing Info Panel */}
          <div className="contact-info-panel">
            <h3 className="info-title">Why Sourced via SuratTextiles?</h3>
            <p className="info-desc">
              We connect domestic retailers and global fashion houses with audited weaving and dyeing houses in Surat's GIDC regions.
            </p>

            <div className="benefit-list">
              <div className="benefit-item">
                <ShieldCheck className="benefit-icon text-gold" size={24} />
                <div>
                  <span className="benefit-header">Audited Manufacturing Units</span>
                  <p className="benefit-text">We filter out agents and direct you straight to primary water jet loom operators and chemical processing mills.</p>
                </div>
              </div>

              <div className="benefit-item">
                <Mail className="benefit-icon text-gold" size={24} />
                <div>
                  <span className="benefit-header">Direct Factory Quotes</span>
                  <p className="benefit-text">Receive wholesale prices per meter directly from GIDC Sachin and Pandesara units without broker layers.</p>
                </div>
              </div>

              <div className="benefit-item">
                <Building className="benefit-icon text-gold" size={24} />
                <div>
                  <span className="benefit-header">Quality Assurance Checks</span>
                  <p className="benefit-text">Get recommendations for independent standard laboratories in Surat to audit warp-weft density prior to baling.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Panel */}
          <div className="contact-form-panel glass-panel">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="inquiry-form">
                <div className="form-row">
                  <div className="form-group half-width">
                    <label className="form-label">Full Name *</label>
                    <input 
                      type="text" 
                      name="name" 
                      value={formData.name} 
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      className="form-input" 
                      required 
                    />
                  </div>
                  <div className="form-group half-width">
                    <label className="form-label">Company Name</label>
                    <input 
                      type="text" 
                      name="company" 
                      value={formData.company} 
                      onChange={handleChange}
                      placeholder="e.g. Apparel Exports Ltd."
                      className="form-input" 
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Email Address *</label>
                  <input 
                    type="email" 
                    name="email" 
                    value={formData.email} 
                    onChange={handleChange}
                    placeholder="e.g. john@company.com"
                    className="form-input" 
                    required 
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Fabric Interest Category</label>
                  <select 
                    name="category" 
                    value={formData.category} 
                    onChange={handleChange}
                    className="form-select"
                  >
                    <option value="sarees">Polyester & Silk Sarees</option>
                    <option value="suits">Salwar Suits & Dress Material</option>
                    <option value="laces">Embroidery & Jari Borders</option>
                    <option value="raw">Raw Weaves (Grey rolls)</option>
                    <option value="digital">Digital Custom Printing runs</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Order Details & Fabric Specs *</label>
                  <textarea 
                    name="details" 
                    value={formData.details} 
                    onChange={handleChange}
                    rows="5"
                    placeholder="Provide details about GSM, weave pattern, required quantities, and target shipping destination..."
                    className="form-textarea" 
                    required 
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary form-submit-btn" 
                  disabled={loading}
                >
                  <Send size={16} />
                  <span>{loading ? 'Transmitting Inquiries...' : 'Transmit Sourcing Request'}</span>
                </button>
              </form>
            ) : (
              <div className="success-message-panel animate-fade-in-up">
                <CheckCircle2 size={54} className="text-gold success-icon" />
                <h3 className="success-title">Inquiry Successfully Transmitted</h3>
                <p className="success-text">
                  Your request has been validated and routed to certified textile manufacturers in GIDC Sachin and Pandesara. A representative will contact you with initial catalog quotes within 24 business hours.
                </p>
                <button 
                  className="btn btn-secondary btn-sm-custom"
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({ name: '', company: '', email: '', category: 'sarees', details: '' });
                  }}
                >
                  Submit Another Inquiry
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .contact-section {
          background: #09070c;
        }

        .orb-contact {
          width: 500px;
          height: 500px;
          background: var(--accent-purple);
          opacity: 0.03 !important;
          bottom: 10%;
          right: -100px;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 60px;
          align-items: start;
          margin-top: 40px;
        }

        @media (max-width: 992px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }

        .info-title {
          font-size: 1.8rem;
          margin-bottom: 12px;
        }

        .info-desc {
          color: var(--text-muted);
          font-size: 1.05rem;
          margin-bottom: 40px;
        }

        .benefit-list {
          display: flex;
          flex-direction: column;
          gap: 28px;
        }

        .benefit-item {
          display: flex;
          gap: 20px;
          align-items: start;
        }

        .benefit-icon {
          flex-shrink: 0;
          margin-top: 4px;
        }

        .benefit-header {
          display: block;
          font-family: var(--font-serif);
          font-size: 1.15rem;
          font-weight: 600;
          color: var(--text-light);
          margin-bottom: 4px;
        }

        .benefit-text {
          font-size: 0.9rem;
          color: var(--text-muted);
          line-height: 1.5;
        }

        /* Form styling */
        .contact-form-panel {
          padding: 40px;
          border-color: rgba(240, 193, 90, 0.15) !important;
        }

        .inquiry-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .form-row {
          display: flex;
          gap: 20px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .half-width {
          width: 50%;
        }

        .form-label {
          font-family: var(--font-sans);
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--accent-gold);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .form-input, .form-select, .form-textarea {
          width: 100%;
          padding: 12px 16px;
          background: rgba(0, 0, 0, 0.2);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          color: var(--text-light);
          font-family: var(--font-sans);
          font-size: 16px;
          transition: all 0.3s;
        }

        .form-input:focus, .form-select:focus, .form-textarea:focus {
          outline: none;
          border-color: var(--accent-gold);
          box-shadow: 0 0 10px rgba(240, 193, 90, 0.15);
        }

        .form-select option {
          background: var(--bg-darker);
          color: var(--text-light);
        }

        .form-textarea {
          resize: vertical;
        }

        .form-submit-btn {
          width: 100%;
          justify-content: center;
          padding: 14px;
        }

        .form-submit-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        /* Success screen styling */
        .success-message-panel {
          text-align: center;
          padding: 30px 10px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
        }

        .success-icon {
          animation: spin-slow 20s linear infinite;
        }

        .success-title {
          font-size: 1.8rem;
          line-height: 1.2;
        }

        .success-text {
          color: var(--text-muted);
          font-size: 0.95rem;
          line-height: 1.6;
          max-width: 420px;
          margin: 0 auto 10px;
        }

        @media (max-width: 600px) {
          .contact-form-panel {
            padding: 24px;
          }
          .form-row {
            flex-direction: column;
            gap: 20px;
          }
          .half-width {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
