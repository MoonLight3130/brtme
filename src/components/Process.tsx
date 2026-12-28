import type { CSSProperties } from 'react';

export default function Process() {
  return (
    <section className="process" id="process" aria-label="How we deliver">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow rv"><span className="sq"></span>How We Deliver</p>
            <h2 data-split>From Consultation to commissioning <span className="grad-text">and beyond.</span></h2>
          </div>
          <p className="lede rv">We provide end-to-end consultancy, design, engineering, implementation and lifecycle management, with one dedicated team supporting you from the intial workshop through to commissioning and day-to-day operations.</p>
        </div>
        <div className="steps">
          <div className="step rv"><div className="s-num">01</div><h3>Consult</h3><p>Strategy, assessments and architecture reviews grounded in your operational goals.</p><span className="s-bar"></span></div>
          <div className="step rv" style={{ '--d': '.06s' } as CSSProperties}><div className="s-num">02</div><h3>Design</h3><p>Standards led designs for networks, facilities, security and building systems.</p><span className="s-bar"></span></div>
          <div className="step rv" style={{ '--d': '.12s' } as CSSProperties}><div className="s-num">03</div><h3>Engineering</h3><p>Detailed engineering, vendor alignment and build to spec solution configuration.</p><span className="s-bar"></span></div>
          <div className="step rv"><div className="s-num">04</div><h3>Implementation</h3><p>Project managed installation and integration across every technology package.</p><span className="s-bar"></span></div>
          <div className="step rv" style={{ '--d': '.06s' } as CSSProperties}><div className="s-num">05</div><h3>Commissioning</h3><p>Testing, commissioning and handover with documentation your team can run on.</p><span className="s-bar"></span></div>
          <div className="step rv" style={{ '--d': '.12s' } as CSSProperties}><div className="s-num">06</div><h3>Operation & Support</h3><p>24/7 maintenance, DC operations, monitoring and lifecycle management.</p><span className="s-bar"></span></div>
        </div>
      </div>
    </section>
  );
}