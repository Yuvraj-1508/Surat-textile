import React, { useState } from 'react';
import { Sliders, Cpu, Activity, Paintbrush, Package, ArrowRight } from 'lucide-react';

export default function Manufacturing() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      title: "Yarn Preparation",
      subtitle: "Step 1: Twisting & Sizing",
      icon: <Sliders size={24} />,
      description: "Raw synthetic filaments (polyester yarn) arrive from petrochemical giants. They are wound onto spindles and twisted up to 4000 turns per meter to provide elasticity, crimp, and stretch. Sizing agents (starch/wax) are applied to strengthen threads for warp stress.",
      machinery: "TFO (Two-for-One) Twisters, Sizing Machines",
      duration: "12 - 24 Hours",
      wastePct: "Under 1.5%"
    },
    {
      title: "Warp Beaming",
      subtitle: "Step 2: Thread Alignment",
      icon: <Activity size={24} />,
      description: "Twisted yarns are loaded onto a creel. Thousands of individual threads are drawn parallel and wound onto a massive steel cylinder called the 'Warp Beam'. Extreme precision is needed to maintain uniform tension; a single loose thread ruins the weave.",
      machinery: "High-Speed Sectional Warping Machines",
      duration: "4 - 6 Hours",
      wastePct: "Minimal (0.2%)"
    },
    {
      title: "Weaving on Loom",
      subtitle: "Step 3: Fabric Formation",
      icon: <Cpu size={24} />,
      description: "The warp beam is loaded onto a loom. Water Jet looms shoot a high-pressure jet of water carrying the weft thread across the warp at speeds exceeding 800 picks per minute. This produces 'Grey Fabric' (raw, stiff, off-white polyester cloth).",
      machinery: "Water Jet Looms, Rapier Looms, Air Jet Looms",
      duration: "8 Hours per 100-meter roll",
      wastePct: "1% - 2%"
    },
    {
      title: "Wet Processing",
      subtitle: "Step 4: Dyeing & Printing",
      icon: <Paintbrush size={24} />,
      description: "Grey fabric is sent to massive GIDC processing houses. It is desized to remove sizing wax, weight-reduced using sodium hydroxide to make it soft like silk, dyed in high-pressure jets, or printed using rotary screens and digital printers.",
      machinery: "High-Temperature Dyeing Jets, Rotary Screen Printers, Digital Printers",
      duration: "48 - 72 Hours (includes curing)",
      wastePct: "3% - 5%"
    },
    {
      title: "Finishing & Value Addition",
      subtitle: "Step 5: Embellishment & Packing",
      icon: <Package size={24} />,
      description: "Printed/dyed fabric is inspected. For high-value garments, it goes to embroidery units for Zari borders, stonework, or laces. The final fabric is ironed on felt calendars, cut, folded, graded (A/B/C quality), and packed in bulk bales.",
      machinery: "Multi-Head Computerized Embroidery, Felt Calendars, Grading Tables",
      duration: "24 - 48 Hours",
      wastePct: "2% (due to grading trims)"
    }
  ];

  return (
    <section id="process" className="section process-section">
      <div className="bg-glow-orb orb-process"></div>
      
      <div className="container">
        <h2 className="section-title">The Loom-to-Loom Process</h2>
        <p className="section-subtitle">
          Follow the industrial lifecycle of how raw synthetic yarn transforms into high-grade finished fabric.
        </p>

        {/* Steps navigation tabs */}
        <div className="process-navigation-wrapper">
          <div className="process-line"></div>
          <div className="process-tabs">
            {steps.map((step, idx) => (
              <button
                key={idx}
                className={`process-tab-node ${activeStep === idx ? 'active' : ''}`}
                onClick={() => setActiveStep(idx)}
                aria-label={`Step ${idx + 1}: ${step.title}`}
              >
                <div className="node-number">{idx + 1}</div>
                <span className="node-label">{step.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Display details of active step */}
        <div key={activeStep} className="process-display-card glass-panel animate-fade-in-up">
          <div className="display-card-grid">
            <div className="display-card-left">
              <div className="display-step-meta text-gold">
                {steps[activeStep].icon}
                <span>{steps[activeStep].subtitle}</span>
              </div>
              <h3 className="display-step-title">{steps[activeStep].title}</h3>
              <p className="display-step-desc">{steps[activeStep].description}</p>
            </div>

            <div className="display-card-right">
              <h4 className="tech-specs-title">Process Metrics</h4>
              
              <div className="metric-box">
                <span className="metric-label">Key Machinery</span>
                <span className="metric-value">{steps[activeStep].machinery}</span>
              </div>

              <div className="metric-row">
                <div className="metric-box half">
                  <span className="metric-label">Avg Duration</span>
                  <span className="metric-value text-gold">{steps[activeStep].duration}</span>
                </div>
                <div className="metric-box half">
                  <span className="metric-label">Material Loss</span>
                  <span className="metric-value text-gold">{steps[activeStep].wastePct}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .process-section {
          background: #0a080d;
        }

        .orb-process {
          width: 500px;
          height: 500px;
          background: var(--accent-gold);
          opacity: 0.03 !important;
          top: 40%;
          left: -150px;
        }

        /* Interactive Timeline Navigation */
        .process-navigation-wrapper {
          position: relative;
          margin: 50px auto 70px;
          max-width: 900px;
          padding: 0 10px;
        }

        .process-line {
          position: absolute;
          top: 25px;
          left: 50px;
          right: 50px;
          height: 2px;
          background: rgba(240, 193, 90, 0.15);
          z-index: 1;
        }

        .process-tabs {
          display: flex;
          justify-content: space-between;
          position: relative;
          z-index: 2;
        }

        .process-tab-node {
          background: none;
          border: none;
          display: flex;
          flex-direction: column;
          align-items: center;
          cursor: pointer;
          gap: 12px;
          width: 100px;
        }

        .node-number {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: #14101b;
          border: 2px solid rgba(240, 193, 90, 0.25);
          color: var(--text-muted);
          font-family: var(--font-sans);
          font-weight: 700;
          font-size: 1.1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .node-label {
          font-family: var(--font-sans);
          font-size: 0.8rem;
          color: var(--text-muted);
          font-weight: 600;
          text-align: center;
          transition: color 0.3s;
          white-space: nowrap;
        }

        .process-tab-node:hover .node-number {
          border-color: rgba(240, 193, 90, 0.6);
          color: var(--text-light);
          box-shadow: 0 0 10px rgba(240, 193, 90, 0.1);
        }

        .process-tab-node.active .node-number {
          background: var(--accent-gold);
          border-color: var(--accent-gold);
          color: var(--bg-darker);
          box-shadow: 0 0 20px rgba(240, 193, 90, 0.4);
          transform: scale(1.1);
        }

        .process-tab-node.active .node-label {
          color: var(--accent-gold);
          font-weight: 700;
        }

        /* Details Display Card */
        .process-display-card {
          padding: 40px;
          border-color: rgba(157, 92, 242, 0.12) !important;
        }

        .display-card-grid {
          display: grid;
          grid-template-columns: 1.3fr 0.7fr;
          gap: 40px;
        }

        .display-step-meta {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: var(--font-sans);
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 16px;
        }

        .display-step-title {
          font-size: 2.2rem;
          margin-bottom: 16px;
          line-height: 1.2;
        }

        .display-step-desc {
          color: var(--text-muted);
          font-size: 1.05rem;
          line-height: 1.7;
        }

        .display-card-right {
          background: rgba(0, 0, 0, 0.2);
          border-radius: 12px;
          padding: 30px;
          border: 1px solid rgba(255, 255, 255, 0.04);
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .tech-specs-title {
          font-size: 1.2rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          padding-bottom: 10px;
          margin-bottom: 4px;
        }

        .metric-box {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .metric-label {
          font-family: var(--font-sans);
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .metric-value {
          font-family: var(--font-sans);
          font-size: 0.95rem;
          color: var(--text-light);
          font-weight: 600;
        }

        .metric-row {
          display: flex;
          gap: 20px;
        }

        .metric-box.half {
          width: 50%;
        }

        @media (max-width: 900px) {
          .process-line {
            display: none;
          }
          .process-navigation-wrapper {
            margin-bottom: 40px;
          }
          .process-tabs {
            flex-wrap: wrap;
            justify-content: center;
            gap: 20px;
          }
          .process-tab-node {
            width: calc(33% - 14px);
          }
          .node-label {
            white-space: normal;
          }
          .display-card-grid {
            grid-template-columns: 1fr;
            gap: 30px;
          }
        }

        @media (max-width: 600px) {
          .process-tab-node {
            width: calc(50% - 10px);
          }
          .process-display-card {
            padding: 24px;
          }
        }
      `}</style>
    </section>
  );
}
