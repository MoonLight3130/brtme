export default function Header() {
  return (
    <>
      <header id="site-header">
        <div className="header-bar">
          <a className="logo" href="#top" aria-label="BR Technology, back to top">
            <svg className="logo-mark" viewBox="0 0 60 50" aria-hidden="true">
              <defs><linearGradient id="lg-r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#00b4e6"/><stop offset="1" stopColor="#00c48c"/></linearGradient></defs>
              <path d="M4 4h16c7 0 11 3.4 11 9 0 3.8-2 6.6-5.2 8.2C30 23 32.6 26 32.6 30.4 32.6 37.4 27 41 19 41H4V4zm8.4 8v6.4h7c2.6 0 4-1.2 4-3.2s-1.4-3.2-4-3.2h-7zm0 13.6V33h7.8c3 0 4.6-1.4 4.6-3.7s-1.6-3.7-4.6-3.7h-7.8z" fill="#ffffff"/>
              <path d="M34 4h11.6c6.8 0 10.9 3.6 10.9 9.4 0 4.6-2.7 8-7 9.3L57 41h-9.6l-6.6-16.6h-2.4V41H34V4zm8.4 7.6v6h4.4c2.7 0 4.2-1.1 4.2-3s-1.5-3-4.2-3h-4.4z" fill="url(#lg-r)" transform="translate(-4 0)"/>
            </svg>
            <span><span className="logo-name">BR Technology</span><span className="logo-sub">Design · Integrate · Deliver</span></span>
          </a>
          <nav aria-label="Primary">
            <ul className="nav-links">
              <li><a href="#services" data-nav="services">Services</a></li>
              <li><a href="#projects" data-nav="projects">Projects</a></li>
              <li><a href="#about" data-nav="about">About</a></li>
              <li><a href="#sectors" data-nav="sectors">Sectors</a></li>
              <li><a href="#partners" data-nav="partners">Ecosystem</a></li>
            </ul>
          </nav>
          <a className="btn btn-solid nav-cta" href="#contact"><span className="btn-label">Contact Us</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7"/></svg></a>
          <button className="menu-btn" id="menu-btn" aria-expanded="false" aria-controls="menu-overlay" aria-label="Open menu">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg>
          </button>
        </div>
      </header>

      <div className="menu-overlay" id="menu-overlay" role="dialog" aria-modal="true" aria-label="Site menu" hidden>
        <div className="menu-scroll">
          <div className="menu-grid">
            <div className="menu-group">
              <h3>Explore</h3>
              <ul className="big">
                <li><a href="#services">Services <span className="idx">01</span></a></li>
                <li><a href="#projects">Projects <span className="idx">02</span></a></li>
                <li><a href="#about">About <span className="idx">03</span></a></li>
                <li><a href="#sectors">Sectors <span className="idx">04</span></a></li>
                <li><a href="#contact">Contact <span className="idx">05</span></a></li>
              </ul>
            </div>
            <div className="menu-group">
              <h3>Services <sup>8</sup></h3>
              <ul>
                <li><a href="#service-digital" data-activate="service-digital" data-service-link="Digital Infrastructure &amp; ICT">Digital Infrastructure &amp; ICT <span className="idx">01</span></a></li>
                <li><a href="#service-network" data-activate="service-network" data-service-link="Network &amp; Wireless">Network &amp; Wireless <span className="idx">02</span></a></li>
                <li><a href="#service-cyber" data-activate="service-cyber" data-service-link="Cybersecurity">Cybersecurity <span className="idx">03</span></a></li>
                <li><a href="#service-cabling" data-activate="service-cabling" data-service-link="Structured Cabling">Structured Cabling <span className="idx">04</span></a></li>
                <li><a href="#service-datacentre" data-activate="service-datacentre" data-service-link="Data Center Design &amp; Build">Data Center Design &amp; Build <span className="idx">05</span></a></li>
                <li><a href="#service-physical" data-activate="service-physical" data-service-link="Physical Security">Physical Security <span className="idx">06</span></a></li>
                <li><a href="#service-av" data-activate="service-av" data-service-link="AV, IPTV &amp; Control Rooms">AV, IPTV &amp; Control Rooms <span className="idx">07</span></a></li>
                <li><a href="#service-smart" data-activate="service-smart" data-service-link="Smart Building &amp; Hospitality">Smart Building &amp; Hospitality <span className="idx">08</span></a></li>
              </ul>
            </div>
            <div className="menu-group">
              <h3>Sectors <sup>6</sup></h3>
              <ul>
                <li><a href="#sectors">Hospitality <span className="idx">01</span></a></li>
                <li><a href="#sectors">Government &amp; Utilities <span className="idx">02</span></a></li>
                <li><a href="#sectors">Data Centers &amp; Cloud <span className="idx">03</span></a></li>
                <li><a href="#sectors">Enterprise &amp; Fintech <span className="idx">04</span></a></li>
                <li><a href="#sectors">Smart Buildings &amp; Campuses <span className="idx">05</span></a></li>
                <li><a href="#sectors">Aviation &amp; Oil &amp; Gas <span className="idx">06</span></a></li>
              </ul>
            </div>
            <div className="menu-group">
              <h3>Company</h3>
              <ul>
                <li><a href="#about">Vision &amp; Mission <span className="idx">↗</span></a></li>
                <li><a href="#process">How We Deliver <span className="idx">↗</span></a></li>
                <li><a href="#projects">Delivered Projects <span className="idx">↗</span></a></li>
                <li><a href="#partners">Technology Ecosystem <span className="idx">↗</span></a></li>
                <li><a href="mailto:info@brtme.com">info@brtme.com <span className="idx">↗</span></a></li>
                <li><a href="tel:+971505503091">+971 50 550 3091 <span className="idx">↗</span></a></li>
              </ul>
            </div>
          </div>
        </div>
        <a className="menu-talk" href="#contact"><span>Talk to us</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7"/></svg></a>
      </div>
    </>
  );
}
