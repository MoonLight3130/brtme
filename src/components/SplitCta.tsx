import { images } from '../assets/images';

export default function SplitCta() {
  return (
        <div className="split-cta">
          <a className="cta-panel cta-a" href="#contact">
            <div>
              <p className="eyebrow"><span className="sq"></span>Start a Project</p>
              <h2 style={{ marginTop: '24px' }}>Have infrastructure to design, integrate or deliver?</h2>
            </div>
            <span className="cta-foot">Talk to our team
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7"/></svg></span>
          </a>
          <a className="cta-panel cta-b" href="#projects">
            <img src={images.image08} alt="" loading="lazy" />
            <div>
              <p className="eyebrow"><span className="sq"></span>Delivered Work</p>
              <h2 style={{ marginTop: '24px' }}>Hotels, utilities, courts and operations hubs.</h2>
            </div>
            <span className="cta-foot">View selected projects
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7"/></svg></span>
          </a>
        </div>
  );
}
