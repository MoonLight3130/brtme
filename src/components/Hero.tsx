import { images } from '../assets/images';
import type { CSSProperties } from 'react';

export default function Hero() {
  return (
        <div className="hero" id="top">
          <div className="wrap hero-inner">
            <div className="hero-grid">
              <div>
                <p className="eyebrow rv"><span className="sq"></span>BR Technology — Middle East</p>
                <h1 data-split>Intelligent infrastructure for <span className="grad-text">connected businesses.</span></h1>
                <p className="hero-sub rv" style={{ '--d': '.3s' } as CSSProperties}>We integrate <strong>digital infrastructure, data center facilities and building technology</strong> — consultancy, design, engineering, implementation and lifecycle management, end to end.</p>
                <div className="hero-ctas rv" style={{ '--d': '.42s' } as CSSProperties}>
                  <a className="btn btn-solid" href="#contact"><span className="btn-label">Start a project</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7"/></svg></a>
                  <a className="btn btn-outline" href="#services"><span className="btn-label">Explore services</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7"/></svg></a>
                </div>
                <div className="hero-tags rv" style={{ '--d': '.54s' } as CSSProperties} aria-label="Focus areas">
                  <span>AI-Ready Data Centers</span><span>Smart Buildings</span><span>Cybersecurity</span><span>Critical Infrastructure</span>
                </div>
              </div>
              <div className="hero-media">
                <div className="hero-frame">
                  <img id="hero-img" src={images.image01} alt="A smart high-rise tower at dusk with an illuminated data center core and connected buildings around it" width="1045" height="1296" />
                </div>
                <div className="hero-badge">
                  <span className="pulse" aria-hidden="true"></span>
                  <span><strong>Design. Integrate. Deliver.</strong>
                  <span>Intelligent infrastructure, digital transformation and sustainable innovation — from one accountable team.</span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
  );
}
