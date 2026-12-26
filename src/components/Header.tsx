import { useState, useEffect } from 'react';

export default function Header() {
  const [isPastHero, setIsPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // Switch from flat hero navbar to oval pill navbar after scrolling past hero threshold
      const pastHeroThreshold = window.innerHeight * 0.65;
      setIsPastHero(window.scrollY > pastHeroThreshold);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <style>{`
        /* ===== BASE HEADER WRAPPER ===== */
        #site-header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          padding: 0;
          pointer-events: none;
          transform: translateY(0);
          opacity: 1;
          transition: padding 0.4s cubic-bezier(0.22, 1, 0.36, 1),
                      transform 0.38s cubic-bezier(0.22, 1, 0.36, 1),
                      opacity 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }

        #site-header.nav-hidden {
          transform: translateY(-130%);
          opacity: 0;
        }

        /* ===== STATE 1: HERO PAGE NAVBAR (Image 2 - Full-width, clean, sharp buttons) ===== */
        #site-header .header-bar {
          pointer-events: auto;
          max-width: 100%;
          margin: 0 auto;
          padding: 20px 36px;
          border-radius: 0px;
          background: transparent;
          backdrop-filter: none;
          -webkit-backdrop-filter: none;
          border: 1px solid transparent;
          box-shadow: none;
          transition: max-width 0.45s cubic-bezier(0.22, 1, 0.36, 1),
                      padding 0.4s cubic-bezier(0.22, 1, 0.36, 1),
                      border-radius 0.4s cubic-bezier(0.22, 1, 0.36, 1),
                      background 0.35s ease,
                      border-color 0.35s ease,
                      box-shadow 0.35s ease;
        }

        #site-header .nav-links a {
          border-radius: 4px;
          transition: border-radius 0.35s ease, background 0.2s ease, color 0.2s ease;
        }

        #site-header .nav-cta {
          border-radius: 4px;
          transition: border-radius 0.35s ease, transform 0.2s ease, box-shadow 0.2s ease;
        }

        #site-header .menu-btn {
          border-radius: 4px;
          transition: border-radius 0.35s ease, background 0.2s ease, border-color 0.2s ease;
        }

        /* ===== STATE 2: SCROLLED PAST HERO (Image 1 - Floating Oval Pill Glassmorphism) ===== */
        #site-header.is-pill {
          padding: 16px 24px;
        }

        #site-header.is-pill .header-bar {
          max-width: 1240px;
          padding: 10px 14px 10px 24px;
          border-radius: 9999px !important;
          background: rgba(6, 17, 36, 0.58) !important;
          backdrop-filter: blur(18px) saturate(160%) !important;
          -webkit-backdrop-filter: blur(18px) saturate(160%) !important;
          border: 1px solid rgba(255, 255, 255, 0.14) !important;
          box-shadow: 0 10px 34px rgba(0, 0, 0, 0.32),
                      inset 0 1px 0 rgba(255, 255, 255, 0.12) !important;
        }

        #site-header.is-pill .nav-links a {
          border-radius: 9999px !important;
        }

        #site-header.is-pill .nav-cta {
          border-radius: 9999px !important;
          padding: 10px 20px !important;
        }

        #site-header.is-pill .menu-btn {
          border-radius: 50% !important;
        }

        @media (max-width: 640px) {
          #site-header .header-bar {
            padding: 14px 16px;
          }
          #site-header.is-pill {
            padding: 10px 14px;
          }
          #site-header.is-pill .header-bar {
            padding: 8px 10px 8px 16px;
          }
        }
      `}</style>

      <header
        id="site-header"
        className={isPastHero ? 'is-pill' : ''}
      >
        <div className="header-bar">
          <a className="logo" href="#top" aria-label="BR Technology, back to top">
            <svg className="logo-mark" viewBox="0 0 2000 938" aria-hidden="true">
              <path fill="#ffffff" fillRule="evenodd" d="M0 0L512 2L556 12L598 30L642 60L670 88L700 130L722 176L734 216L742 272L740 326L728 368L716 392L692 424L654 454L654 458L686 480L726 524L754 574L768 620L772 646L770 720L756 772L734 812L712 844L688 868L652 894L604 918L546 934L520 938L0 938Z M622 0L1120 0L1148 4L1214 24L1266 54L1306 90L1336 130L1360 178L1372 216L1380 262L1380 342L1372 388L1360 426L1326 490L1300 522L1272 548L1222 582L1142 616L1388 938L1200 938L1118 938L1114 934L764 468L744 446L760 432L1058 432L1110 414L1144 386L1158 366L1170 336L1172 284L1164 254L1154 234L1118 196L1098 186L1068 178L760 178L752 148L732 110L714 86L678 48L674 48Z M200 178L198 386L440 386L476 374L498 356L506 350L522 324L530 292L530 274L518 232L482 194L436 178Z M200 556L198 764L492 764L520 754L540 738L564 696L568 644L552 598L522 568L486 556Z" />
              <path fill="#03c6bb" d="M1278 0L1900 0L1946 14L1982 48L1994 72L2000 96L2000 178L1738 178L1738 676L1738 938L1540 938L1540 178L1408 178L1404 168Z" />
            </svg>
            <span><span className="logo-name">BR Technology</span><span className="logo-sub">Design · Integrate · Deliver</span></span>
          </a>
          <nav aria-label="Primary">
            <ul className="nav-links">
              <li><a href="#about" data-nav="about">About</a></li>
              <li><a href="#services" data-nav="services">Services</a></li>

              <li><a href="#sectors" data-nav="sectors">Sectors</a></li>
              <li><a href="#partners" data-nav="partners">Ecosystem</a></li>
            </ul>
          </nav>
          <a className="btn btn-solid nav-cta" href="#contact"><span className="btn-label">Contact Us</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7" /></svg></a>
          <button className="menu-btn" id="menu-btn" aria-expanded="false" aria-controls="menu-overlay" aria-label="Open menu">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M12 4v16M4 12h16" /></svg>
          </button>
        </div>
      </header>

      <div className="menu-overlay" id="menu-overlay" role="dialog" aria-modal="true" aria-label="Site menu" hidden>
        <div className="menu-scroll">
          <div className="menu-grid">
            <div className="menu-group">
              <h3>Explore</h3>
              <ul className="big">
                <li><a href="#about">About <span className="idx">01</span></a></li>
                <li><a href="#services">Services <span className="idx">02</span></a></li>

                <li><a href="#sectors">Sectors <span className="idx">04</span></a></li>
                <li><a href="#contact">Contact <span className="idx">05</span></a></li>
              </ul>
            </div>
            <div className="menu-group">
              <h3>Services <sup>8</sup></h3>
              <ul>
                <li><a href="#service-network" data-activate="service-network" data-service-link="Network & Wireless">Network & Wireless <span className="idx">01</span></a></li>
                <li><a href="#service-datacentre" data-activate="service-datacentre" data-service-link="Data Center Design & Build">Data Center Design & Build <span className="idx">02</span></a></li>
                <li><a href="#service-digital" data-activate="service-digital" data-service-link="Digital Infrastructure & ICT">Digital Infrastructure & ICT <span className="idx">03</span></a></li>
                <li><a href="#service-cyber" data-activate="service-cyber" data-service-link="Cybersecurity">Cybersecurity <span className="idx">04</span></a></li>
                <li><a href="#service-cabling" data-activate="service-cabling" data-service-link="Structured Cabling">Structured Cabling <span className="idx">05</span></a></li>
                <li><a href="#service-physical" data-activate="service-physical" data-service-link="Physical Security">Physical Security <span className="idx">06</span></a></li>
                <li><a href="#service-av" data-activate="service-av" data-service-link="AV, IPTV & Control Rooms">AV, IPTV & Control Rooms <span className="idx">07</span></a></li>
                <li><a href="#service-smart" data-activate="service-smart" data-service-link="Smart Building & Hospitality">Smart Building & Hospitality <span className="idx">08</span></a></li>
              </ul>
            </div>
            <div className="menu-group">
              <h3>Sectors <sup>5</sup></h3>
              <ul>
                <li><a href="#sectors">Enterprise <span className="idx">01</span></a></li>
                <li><a href="#sectors">Government <span className="idx">02</span></a></li>
                <li><a href="#sectors">Banking &amp; Finance <span className="idx">03</span></a></li>
                <li><a href="#sectors">Data Centers &amp; Hyperscalers <span className="idx">04</span></a></li>
                <li><a href="#sectors">Hospitality &amp; Healthcare <span className="idx">05</span></a></li>
              </ul>
            </div>
            <div className="menu-group">
              <h3>Company</h3>
              <ul>
                <li><a href="#about">Vision & Mission <span className="idx">↗</span></a></li>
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
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7" /></svg></a>
      </div>
    </>
  );
}