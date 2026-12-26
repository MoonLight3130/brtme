import { images } from '../assets/images';
import type { CSSProperties } from 'react';

export default function About() {
  return (
    <section className="about" id="about">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow rv"><span className="sq"></span>About BR Technology</p>
            <h2 data-split>One partner for the systems your building <span className="grad-text">runs on.</span></h2>
          </div>
          <p className="lede rv">Cloud connectivity, enterprise networks, data center facilities, security and smart building systems, designed and delivered as one converged platform, not a pile of disconnected packages.</p>
        </div>

        <div className="about-grid">
          <div className="about-copy">
            <p className="lead rv"><strong>BR Technology integrates digital infrastructure, data center facilities and building technology</strong> to support businesses across the Middle East.</p>
            <p className="body rv">From immediate ICT and ELV work to long term programmes in AI data centers, critical infrastructure and smart building technologies, we stay accountable through consultancy, design, engineering, implementation and lifecycle management.</p>
            <div className="vm-list">
              <div className="vm-row rv">
                <h3>Vision</h3>
                <p>To be a <strong>leading, trusted technology partner in the Middle East</strong>, shaping intelligent, sustainable and resilient digital infrastructure for the AI era.</p>
              </div>
              <div className="vm-row rv" style={{ '--d': '.08s' } as CSSProperties}>
                <h3>Mission</h3>
                <p>To empower businesses and communities with <strong>innovative, secure, energy efficient solutions</strong>: AI ready data centers, digital infrastructure, smart buildings and cybersecurity that deliver measurable business value.</p>
              </div>
              <div className="vm-row rv" style={{ '--d': '.16s' } as CSSProperties}>
                <h3>Objective</h3>
                <p>To be the <strong>preferred technology solutions provider</strong> for end to end consultancy, design, engineering, implementation and lifecycle management, built on operational excellence and long term customer relationships.</p>
              </div>
            </div>
          </div>
          <div className="about-media rv" style={{ '--d': '.12s' } as CSSProperties}>
            <div className="frame">
              <img src={images.image02} alt="An isometric smart building campus with server halls, CCTV and connected data streams at night" width="830" height="945" loading="lazy" />
            </div>
            <div className="about-caption"><span>Intelligent Infrastructure</span><span>Digital Transformation</span><span>Sustainable Innovation</span></div>
          </div>
        </div>


      </div>
    </section>
  );
}