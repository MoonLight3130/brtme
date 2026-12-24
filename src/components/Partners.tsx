import type { CSSProperties } from 'react';

export default function Partners() {
  return (
        <section className="partners" id="partners">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="eyebrow rv"><span className="sq"></span>Technology Ecosystem</p>
                <h2 data-split>Best-of-breed platforms, <span className="grad-text">integrated by us.</span></h2>
              </div>
              <p className="lede rv">Solutions are built from a broad technology ecosystem and aligned to each client's approved vendor list — never a single-vendor lock-in.</p>
            </div>
            <div className="partner-grid">
              <div className="partner-group rv">
                <h3>Structured Cabling <span className="n">01</span></h3>
                <div className="partner-names"><span>CommScope</span><span>Panduit</span><span>Corning</span><span>R&amp;M</span><span>Leviton</span><span>Siemon</span><span>Excel</span></div>
              </div>
              <div className="partner-group rv" style={{ '--d': '.06s' } as CSSProperties}>
                <h3>Network &amp; Wireless <span className="n">02</span></h3>
                <div className="partner-names"><span>Cisco</span><span>Palo Alto Networks</span><span>Fortinet</span></div>
              </div>
              <div className="partner-group rv" style={{ '--d': '.12s' } as CSSProperties}>
                <h3>CCTV &amp; Physical Security <span className="n">03</span></h3>
                <div className="partner-names"><span>Axis</span><span>Pelco</span><span>Hikvision</span><span>Milestone</span><span>Dahua</span><span>Lenel</span><span>HID</span></div>
              </div>
              <div className="partner-group rv">
                <h3>AV &amp; Collaboration <span className="n">04</span></h3>
                <div className="partner-names"><span>Barco</span><span>Christie</span><span>Samsung</span><span>Shure</span><span>Crestron</span><span>Bose</span><span>Jabra</span></div>
              </div>
              <div className="partner-group rv" style={{ '--d': '.06s' } as CSSProperties}>
                <h3>Data Center <span className="n">05</span></h3>
                <div className="partner-names"><span>Schneider Electric</span><span>Sunbird</span><span>LiquidStack</span><span>ABB</span></div>
              </div>
              <div className="partner-group rv" style={{ '--d': '.12s' } as CSSProperties}>
                <h3>Hospitality &amp; Access <span className="n">06</span></h3>
                <div className="partner-names"><span>Interel</span><span>ABB</span><span>Schneider Electric</span><span>VingCard Elsafe</span><span>ASSA ABLOY</span></div>
              </div>
            </div>
            <p className="partners-note rv">Names shown reflect the technology ecosystem in the BR Technology profile. Final platform selection is confirmed against project requirements and each client's approved vendor list.</p>
          </div>
        </section>
  );
}
