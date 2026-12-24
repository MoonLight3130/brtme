export default function Footer() {
  return (
      <footer>
        <div className="wrap footer-top">
          <div className="footer-grid">
            <div>
              <a className="logo" href="#top" aria-label="BR Technology, back to top">
                <svg className="logo-mark" viewBox="0 0 60 50" aria-hidden="true">
                  <defs><linearGradient id="lg-r2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#00b4e6"/><stop offset="1" stopColor="#00c48c"/></linearGradient></defs>
                  <path d="M4 4h16c7 0 11 3.4 11 9 0 3.8-2 6.6-5.2 8.2C30 23 32.6 26 32.6 30.4 32.6 37.4 27 41 19 41H4V4zm8.4 8v6.4h7c2.6 0 4-1.2 4-3.2s-1.4-3.2-4-3.2h-7zm0 13.6V33h7.8c3 0 4.6-1.4 4.6-3.7s-1.6-3.7-4.6-3.7h-7.8z" fill="#ffffff"/>
                  <path d="M34 4h11.6c6.8 0 10.9 3.6 10.9 9.4 0 4.6-2.7 8-7 9.3L57 41h-9.6l-6.6-16.6h-2.4V41H34V4zm8.4 7.6v6h4.4c2.7 0 4.2-1.1 4.2-3s-1.5-3-4.2-3h-4.4z" fill="url(#lg-r2)" transform="translate(-4 0)"/>
                </svg>
                <span><span className="logo-name">BR Technology</span><span className="logo-sub">Design · Integrate · Deliver</span></span>
              </a>
              <p className="footer-blurb">Intelligent infrastructure for connected businesses — digital infrastructure, data center facilities and building technology across the Middle East.</p>
              <div className="footer-contact">
                <a href="mailto:info@brtme.com">info@brtme.com</a>
                <a href="tel:+971505503091">+971 50 550 3091</a>
                <a href="https://www.brtme.com" target="_blank" rel="noopener">www.brtme.com</a>
              </div>
            </div>
            <nav aria-label="Explore">
              <h3>Explore</h3>
              <ul>
                <li><a href="#about">About <span aria-hidden="true">↗</span></a></li>
                <li><a href="#services">Services <span aria-hidden="true">↗</span></a></li>
                <li><a href="#process">How We Deliver <span aria-hidden="true">↗</span></a></li>
                <li><a href="#projects">Projects <span aria-hidden="true">↗</span></a></li>
                <li><a href="#sectors">Sectors <span aria-hidden="true">↗</span></a></li>
                <li><a href="#partners">Ecosystem <span aria-hidden="true">↗</span></a></li>
                <li><a href="#contact">Contact <span aria-hidden="true">↗</span></a></li>
              </ul>
            </nav>
            <nav aria-label="Services">
              <h3>Services <sup>8</sup></h3>
              <ul>
                <li><a href="#service-digital" data-activate="service-digital" data-service-link="Digital Infrastructure &amp; ICT">Digital Infrastructure &amp; ICT</a></li>
                <li><a href="#service-network" data-activate="service-network" data-service-link="Network &amp; Wireless">Network &amp; Wireless</a></li>
                <li><a href="#service-cyber" data-activate="service-cyber" data-service-link="Cybersecurity">Cybersecurity</a></li>
                <li><a href="#service-cabling" data-activate="service-cabling" data-service-link="Structured Cabling">Structured Cabling</a></li>
                <li><a href="#service-datacentre" data-activate="service-datacentre" data-service-link="Data Center Design &amp; Build">Data Center Design &amp; Build</a></li>
                <li><a href="#service-physical" data-activate="service-physical" data-service-link="Physical Security">Physical Security</a></li>
                <li><a href="#service-av" data-activate="service-av" data-service-link="AV, IPTV &amp; Control Rooms">AV, IPTV &amp; Control Rooms</a></li>
                <li><a href="#service-smart" data-activate="service-smart" data-service-link="Smart Building &amp; Hospitality">Smart Building &amp; Hospitality</a></li>
              </ul>
            </nav>
            <nav aria-label="Sectors">
              <h3>Sectors <sup>6</sup></h3>
              <ul>
                <li><a href="#sectors">Hospitality</a></li>
                <li><a href="#sectors">Government &amp; Utilities</a></li>
                <li><a href="#sectors">Data Centers &amp; Cloud</a></li>
                <li><a href="#sectors">Enterprise &amp; Fintech</a></li>
                <li><a href="#sectors">Smart Buildings &amp; Campuses</a></li>
                <li><a href="#sectors">Aviation &amp; Oil &amp; Gas</a></li>
              </ul>
            </nav>
          </div>
          <div className="footer-word" aria-hidden="true">BR TECHNOLOGY</div>
          <div className="footer-bottom">
            <span>© <span id="year">2026</span> BR Technology. All rights reserved.</span>
            <span>Intelligent Infrastructure · Digital Transformation · Sustainable Innovation</span>
          </div>
        </div>
      </footer>
  );
}
