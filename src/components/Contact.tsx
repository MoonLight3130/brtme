import type { CSSProperties } from 'react';

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap contact-grid">
        <div>
          <p className="eyebrow rv"><span className="sq"></span>Contact Us</p>
          <h2 data-split>Start the <span className="grad-text">conversation.</span></h2>
          <p className="lede rv">Tell us about the facility, programme or problem: a data center to build, a hotel to connect, a security operation to stand up. We'll respond with next steps.</p>
          <ul className="contact-details">
            <li className="rv"><a href="mailto:info@brtme.com"><span className="cd-label">Email</span><span className="cd-value">info@brtme.com</span></a></li>
            <li className="rv" style={{ '--d': '.06s' } as CSSProperties}><a href="tel:+971505503091"><span className="cd-label">Mobile</span><span className="cd-value">+971 50 550 3091</span></a></li>
            <li className="rv" style={{ '--d': '.12s' } as CSSProperties}><a href="https://www.brtme.com" target="_blank" rel="noopener"><span className="cd-label">Web</span><span className="cd-value">www.brtme.com</span></a></li>
            <li className="rv" style={{ '--d': '.18s' } as CSSProperties}><span className="cd-static"><span className="cd-label">Focus</span><span className="cd-value">Middle East</span></span></li>
          </ul>
        </div>

        <div className="form-card rv">
          <form id="consult-form" noValidate>
            <h3>Project enquiry</h3>
            <p className="form-sub">Complete the form and we'll prepare an email to info@brtme.com in your mail app. Nothing is sent until you press send there.</p>

            <div className="field-row">
              <div className="field" data-field="name">
                <label htmlFor="f-name">Full name <span className="req">*</span></label>
                <input id="f-name" name="name" type="text" autoComplete="name" placeholder="Your name" />
                <p className="error" role="alert">Please enter your name.</p>
              </div>
              <div className="field" data-field="email">
                <label htmlFor="f-email">Business email <span className="req">*</span></label>
                <input id="f-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" />
                <p className="error" role="alert">Please enter a valid email address.</p>
              </div>
            </div>

            <div className="field-row">
              <div className="field" data-field="phone">
                <label htmlFor="f-phone">Contact number <span className="req">*</span></label>
                <input id="f-phone" name="phone" type="tel" autoComplete="tel" placeholder="+971 50 000 0000" />
                <p className="error" role="alert">Please enter a valid contact number.</p>
              </div>
              <div className="field" data-field="company">
                <label htmlFor="f-company">Company <span className="opt">(optional)</span></label>
                <input id="f-company" name="company" type="text" autoComplete="organization" placeholder="Your organisation" />
                <p className="error" role="alert">Please enter your company name.</p>
              </div>
            </div>

            <div className="field" data-field="service">
              <label htmlFor="f-service">Service needed <span className="req">*</span></label>
              <select id="f-service" name="service">
                <option value="">Select a service…</option>
                <option>Network & Wireless</option>
                <option>Data Center Design & Build</option>
                <option>Digital Infrastructure & ICT</option>
                <option>Cybersecurity</option>
                <option>Structured Cabling</option>
                <option>Physical Security</option>
                <option>AV, IPTV & Control Rooms</option>
                <option>Smart Building & Hospitality</option>
                <option>Not sure yet, please advise</option>
              </select>
              <p className="error" role="alert">Please choose a service.</p>
            </div>

            <div className="field" data-field="message">
              <label htmlFor="f-message">About your project <span className="opt"></span></label>
              <textarea id="f-message" name="message" placeholder="Facility type, location, scale, timeline, or the problem you're trying to solve…"></textarea>
              <p className="error" role="alert">Please add a few more words, or leave this blank.</p>
            </div>

            <button className="btn btn-navy submit-btn" type="submit"><span className="btn-label">Prepare my enquiry email</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7" /></svg>
            </button>
            <p className="form-note">This form composes an email in your own mail app. It does not send or store anything on this page.</p>
          </form>

          <div className="success" id="form-success" hidden tabIndex={-1}>
            <span className="check"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4.5 12.5l5 5L19.5 7" /></svg></span>
            <h3 id="success-title">Your enquiry is ready to send.</h3>
            <p>We've opened your mail app with the enquiry addressed to <b>info@brtme.com</b>. Just press send there. If it didn't open, copy the summary below and email it to us directly.</p>
            <div className="summary" id="success-summary"></div>
            <div className="success-actions">
              <a className="btn btn-navy" id="mailto-again" href="mailto:info@brtme.com"><span className="btn-label">Open email again</span></a>
              <button className="btn btn-line" type="button" id="copy-enquiry"><span className="btn-label">Copy enquiry</span></button>
              <button className="btn btn-line" type="button" id="send-another"><span className="btn-label">Write another</span></button>
            </div>
            <p className="form-note" id="copy-status" role="status" aria-live="polite"></p>
          </div>
        </div>
      </div>
    </section>
  );
}
