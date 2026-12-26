export default function Footer() {
  return (
    <footer>
      <div className="wrap footer-top">
        <div className="footer-grid">
          <div>
            <a className="logo" href="#top" aria-label="BR Technology, back to top">
              <svg className="logo-mark" viewBox="0 0 2000 938" aria-hidden="true">
                <path fill="#ffffff" fillRule="evenodd" d="M0 0L512 2L556 12L598 30L642 60L670 88L700 130L722 176L734 216L742 272L740 326L728 368L716 392L692 424L654 454L654 458L686 480L726 524L754 574L768 620L772 646L770 720L756 772L734 812L712 844L688 868L652 894L604 918L546 934L520 938L0 938Z M622 0L1120 0L1148 4L1214 24L1266 54L1306 90L1336 130L1360 178L1372 216L1380 262L1380 342L1372 388L1360 426L1326 490L1300 522L1272 548L1222 582L1142 616L1388 938L1200 938L1118 938L1114 934L764 468L744 446L760 432L1058 432L1110 414L1144 386L1158 366L1170 336L1172 284L1164 254L1154 234L1118 196L1098 186L1068 178L760 178L752 148L732 110L714 86L678 48L674 48Z M200 178L198 386L440 386L476 374L498 356L506 350L522 324L530 292L530 274L518 232L482 194L436 178Z M200 556L198 764L492 764L520 754L540 738L564 696L568 644L552 598L522 568L486 556Z" />
                <path fill="#03c6bb" d="M1278 0L1900 0L1946 14L1982 48L1994 72L2000 96L2000 178L1738 178L1738 676L1738 938L1540 938L1540 178L1408 178L1404 168Z" />
              </svg>
              <span><span className="logo-name">BR Technology</span><span className="logo-sub">Design · Integrate · Deliver</span></span>
            </a>
            <p className="footer-blurb">Intelligent infrastructure for connected businesses: digital infrastructure, data center facilities and building technology across the Middle East.</p>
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

              <li><a href="#sectors">Sectors <span aria-hidden="true">↗</span></a></li>
              <li><a href="#partners">Ecosystem <span aria-hidden="true">↗</span></a></li>
              <li><a href="#contact">Contact <span aria-hidden="true">↗</span></a></li>
            </ul>
          </nav>
          <nav aria-label="Services">
            <h3>Services <sup>8</sup></h3>
            <ul>
              <li><a href="#service-network" data-activate="service-network" data-service-link="Network & Wireless">Network & Wireless</a></li>
              <li><a href="#service-datacentre" data-activate="service-datacentre" data-service-link="Data Center Design & Build">Data Center Design & Build</a></li>
              <li><a href="#service-digital" data-activate="service-digital" data-service-link="Digital Infrastructure & ICT">Digital Infrastructure & ICT</a></li>
              <li><a href="#service-cyber" data-activate="service-cyber" data-service-link="Cybersecurity">Cybersecurity</a></li>
              <li><a href="#service-cabling" data-activate="service-cabling" data-service-link="Structured Cabling">Structured Cabling</a></li>
              <li><a href="#service-physical" data-activate="service-physical" data-service-link="Physical Security">Physical Security</a></li>
              <li><a href="#service-av" data-activate="service-av" data-service-link="AV, IPTV & Control Rooms">AV, IPTV & Control Rooms</a></li>
              <li><a href="#service-smart" data-activate="service-smart" data-service-link="Smart Building & Hospitality">Smart Building & Hospitality</a></li>
            </ul>
          </nav>
          <nav aria-label="Sectors">
            <h3>Sectors <sup>5</sup></h3>
            <ul>
              <li><a href="#sectors">Enterprise</a></li>
              <li><a href="#sectors">Government</a></li>
              <li><a href="#sectors">Banking &amp; Finance</a></li>
              <li><a href="#sectors">Data Centers &amp; Hyperscalers</a></li>
              <li><a href="#sectors">Hospitality &amp; Healthcare</a></li>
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
