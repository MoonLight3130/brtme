import { Link } from 'react-router-dom';
import { images } from '../assets/images';
import datacentreImg from '../assets/images/datacentre.webp';
import smartbuildingImg from '../assets/images/smartbuilding.webp';

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow rv"><span className="sq"></span>Our Services <span aria-hidden="true">⁸</span></p>
            <h2 data-split>Everything connected. <span className="grad-text">One accountable team.</span></h2>
          </div>
          <p className="lede rv">Eight service groups covering the full stack of a modern facility. Select a panel to explore scope, sub services and outcomes.</p>
        </div>

        <div className="panels" id="panels">
          <article className="panel active" id="service-network">
            <button type="button" className="panel-toggle" aria-expanded="true" aria-controls="panel-body-network">
              <span className="p-num">01</span><span className="p-vtitle">Network & Wireless</span><span className="p-plus" aria-hidden="true">+</span>
            </button>
            <div className="panel-body" id="panel-body-network">
              <p className="p-tag">Service · 01</p>
              <h3>Network & Wireless</h3>
              <p className="p-desc">Intent based enterprise networking with automation, analytics and assurance built in, on premises and in the cloud.</p>
              <ul>
                <li>Enterprise LAN, WiFi & SD Access</li>
                <li>SD WAN & cloud wireless</li>
                <li>IoT & industrial networking</li>
                <li>Automation, orchestration & AIOps</li>
                <li>Collaboration: calling, meetings, contact center</li>
              </ul>
              <p className="p-outcome"><strong>Outcome:</strong> resilient connectivity people never have to think about.</p>
              <div className="p-visual" data-tilt>
                <img src={images.image03}
                  alt="Network switch with connected cables beneath a mesh of glowing nodes" width="216" height="180" loading="lazy" /></div>
              <div className="p-actions">
                <a className="btn btn-solid p-cta" href="#contact" data-service-link="Network & Wireless"><span className="btn-label">Discuss this service</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7" /></svg></a>
                <Link className="p-more" to="/services/network-and-wireless/">Explore Network & Wireless →</Link>
              </div>
            </div>
          </article>

          <article className="panel" id="service-datacentre">
            <button type="button" className="panel-toggle" aria-expanded="false" aria-controls="panel-body-datacentre">
              <span className="p-num">02</span><span className="p-vtitle">Data Center Design & Build</span><span className="p-plus" aria-hidden="true">+</span>
            </button>
            <div className="panel-body" id="panel-body-datacentre">
              <p className="p-tag">Service · 02</p>
              <h3>Data Center Design & Build</h3>
              <p className="p-desc">Facility engineering for AI ready data centers: power, cooling, white space and operations, from micro to hyperscale ready halls.</p>
              <ul>
                <li>Power: UPS, PDU, busbar, switchgear, generators</li>
                <li>Cooling: chillers, CRAC, containment, liquid cooling</li>
                <li>Fire suppression, VESDA, raised floors, racks</li>
                <li>DCIM / EMS, edge, containerized & micro DCs</li>
                <li>24/7 maintenance & DC operations</li>
              </ul>
              <p className="p-outcome"><strong>Outcome:</strong> commissioned capacity that stays available, efficiently.</p>
              <div className="p-visual" data-tilt><img
                src={datacentreImg}
                alt="Data center aisle with rack rows and structured cabling" width="1600" height="728" loading="lazy" /></div>
              <div className="p-actions">
                <a className="btn btn-solid p-cta" href="#contact" data-service-link="Data Center Design & Build"><span className="btn-label">Discuss this service</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7" /></svg></a>
                <Link className="p-more" to="/services/data-centre-design-and-build/">Explore Data Centre Design & Build →</Link>
              </div>
            </div>
          </article>

          <article className="panel" id="service-digital">
            <button type="button" className="panel-toggle" aria-expanded="false" aria-controls="panel-body-digital">
              <span className="p-num">03</span><span className="p-vtitle">Digital Infrastructure & ICT</span><span className="p-plus" aria-hidden="true">+</span>
            </button>
            <div className="panel-body" id="panel-body-digital">
              <p className="p-tag">Service · 03</p>
              <h3>Digital Infrastructure & ICT</h3>
              <p className="p-desc">The converged foundation everything else runs on: cloud, compute, networks and building systems engineered as one platform.</p>
              <ul>
                <li>Cloud connectivity, compute & storage</li>
                <li>Enterprise networks & converged infrastructure</li>
                <li>Professional services & project management</li>
                <li>Lifecycle support & managed operations</li>
              </ul>
              <p className="p-outcome"><strong>Outcome:</strong> one architecture, one programme team, no gaps between packages.</p>
              <div className="p-visual" data-tilt><img src={images.image02} alt="Smart building campus with connected server halls at night" width="830" height="945" loading="lazy" /></div>
              <div className="p-actions">
                <a className="btn btn-solid p-cta" href="#contact" data-service-link="Digital Infrastructure & ICT"><span className="btn-label">Discuss this service</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7" /></svg></a>
                <Link className="p-more" to="/services/digital-infrastructure-ict/">Explore Digital Infrastructure & ICT →</Link>
              </div>
            </div>
          </article>

          <article className="panel" id="service-cyber">
            <button type="button" className="panel-toggle" aria-expanded="false" aria-controls="panel-body-cyber">
              <span className="p-num">04</span><span className="p-vtitle">Cybersecurity</span><span className="p-plus" aria-hidden="true">+</span>
            </button>
            <div className="panel-body" id="panel-body-cyber">
              <p className="p-tag">Service · 04</p>
              <h3>Cybersecurity</h3>
              <p className="p-desc">A full security practice across people, data, applications, network and endpoints, from strategy and GRC to SOC operations.</p>
              <ul>
                <li>NGFW / IPS & advanced threat prevention</li>
                <li>SOC, SIEM & threat intelligence</li>
                <li>Identity, PAM, MFA & data protection / DLP</li>
                <li>Cloud & application security, OT security</li>
                <li>Assessments, pen testing, IR & forensics</li>
              </ul>
              <p className="p-outcome"><strong>Outcome:</strong> layered protection aligned to ISO 27001 and regional frameworks.</p>
              <div className="p-visual" data-tilt><img src={images.image04} alt="A cyber security operations hub with immersive dashboards and glowing workstations" width="1440" height="906" loading="lazy" /></div>
              <div className="p-actions">
                <a className="btn btn-solid p-cta" href="#contact" data-service-link="Cybersecurity"><span className="btn-label">Discuss this service</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7" /></svg></a>
                <Link className="p-more" to="/services/cybersecurity/">Explore Cybersecurity →</Link>
              </div>
            </div>
          </article>

          <article className="panel" id="service-cabling">
            <button type="button" className="panel-toggle" aria-expanded="false" aria-controls="panel-body-cabling">
              <span className="p-num">05</span><span className="p-vtitle">Structured Cabling</span><span className="p-plus" aria-hidden="true">+</span>
            </button>
            <div className="panel-body" id="panel-body-cabling">
              <p className="p-tag">Service · 05</p>
              <h3>Structured Cabling</h3>
              <p className="p-desc">Standards led passive infrastructure for offices, campuses, hotels and data centers: the layer every other system depends on.</p>
              <ul>
                <li>Office, campus, hotel & residential</li>
                <li>Backbone, FTTH / FTTO & OSP</li>
                <li>Data center cabling & digital ceiling</li>
                <li>Design to TIA/EIA 568, 569, 606, 607 & TIA 942</li>
              </ul>
              <p className="p-outcome"><strong>Outcome:</strong> documented, testable pathways that scale for decades.</p>
              <div className="p-visual" data-tilt><img src={images.image05} alt="Neatly dressed blue structured cabling bundles in a telecom room" width="1152" height="553" loading="lazy" /></div>
              <div className="p-actions">
                <a className="btn btn-solid p-cta" href="#contact" data-service-link="Structured Cabling"><span className="btn-label">Discuss this service</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7" /></svg></a>
                <Link className="p-more" to="/services/structured-cabling/">Explore Structured Cabling →</Link>
              </div>
            </div>
          </article>

          <article className="panel" id="service-physical">
            <button type="button" className="panel-toggle" aria-expanded="false" aria-controls="panel-body-physical">
              <span className="p-num">06</span><span className="p-vtitle">Physical Security</span><span className="p-plus" aria-hidden="true">+</span>
            </button>
            <div className="panel-body" id="panel-body-physical">
              <p className="p-tag">Service · 06</p>
              <h3>Physical Security</h3>
              <p className="p-desc">Video surveillance, analytics and identity based access, unified into centralized security operations.</p>
              <ul>
                <li>CCTV: panoramic, thermal & PTZ cameras</li>
                <li>Built-in analytics & control rooms</li>
                <li>Access control, visitor management & Face ID</li>
                <li>ANPR & vehicle access systems</li>
              </ul>
              <p className="p-outcome"><strong>Outcome:</strong> one operational picture across every site and entry point.</p>
              <div className="p-visual" data-tilt><img src={images.image07} alt="PTZ surveillance camera over a city skyline above a monitoring control room" width="1164" height="1114" loading="lazy" /></div>
              <div className="p-actions">
                <a className="btn btn-solid p-cta" href="#contact" data-service-link="Physical Security"><span className="btn-label">Discuss this service</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7" /></svg></a>
                <Link className="p-more" to="/services/physical-security/">Explore Physical Security →</Link>
              </div>
            </div>
          </article>

          <article className="panel" id="service-av">
            <button type="button" className="panel-toggle" aria-expanded="false" aria-controls="panel-body-av">
              <span className="p-num">07</span><span className="p-vtitle">AV, IPTV & Control Rooms</span><span className="p-plus" aria-hidden="true">+</span>
            </button>
            <div className="panel-body" id="panel-body-av">
              <p className="p-tag">Service · 07</p>
              <h3>AV, IPTV & Control Rooms</h3>
              <p className="p-desc">Meeting, ballroom and command environments where sight, sound and control are engineered together.</p>
              <ul>
                <li>Meeting & ballroom AV, unified collaboration</li>
                <li>Video walls & digital signage</li>
                <li>IPTV / HITV & background music systems</li>
                <li>ISO 11064 informed ergonomic control rooms</li>
              </ul>
              <p className="p-outcome"><strong>Outcome:</strong> spaces that present, decide and operate without friction.</p>
              <div className="p-visual" data-tilt><img src={images.image08} alt="A large operations centre with a video wall and rows of operator workstations" width="1600" height="836" loading="lazy" /></div>
              <div className="p-actions">
                <a className="btn btn-solid p-cta" href="#contact" data-service-link="AV, IPTV & Control Rooms"><span className="btn-label">Discuss this service</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7" /></svg></a>
                <Link className="p-more" to="/services/av-iptv-control-rooms/">Explore AV, IPTV & Control Rooms →</Link>
              </div>
            </div>
          </article>

          <article className="panel" id="service-smart">
            <button type="button" className="panel-toggle" aria-expanded="false" aria-controls="panel-body-smart">
              <span className="p-num">08</span><span className="p-vtitle">Smart Building & Hospitality</span><span className="p-plus" aria-hidden="true">+</span>
            </button>
            <div className="panel-body" id="panel-body-smart">
              <p className="p-tag">Service · 08</p>
              <h3>Smart Building & Hospitality</h3>
              <p className="p-desc">BMS, IoT and guest room automation on an IP backbone, bringing comfort for guests plus control and energy insight for operators.</p>
              <ul>
                <li>BMS, IoT & building automation</li>
                <li>Guest room management: lighting, HVAC, curtains, presence</li>
                <li>Energy management & IP backbone architecture</li>
                <li>Front office, engineering & housekeeping workflows</li>
                <li>Mobile access & PMS integration</li>
              </ul>
              <p className="p-outcome"><strong>Outcome:</strong> efficient buildings and a seamless guest experience.</p>
              <div className="p-visual" data-tilt><img
                src={smartbuildingImg}
                alt="A luxury hotel guest room managed by smart room automation" width="1600" height="738" loading="lazy" /></div>
              <div className="p-actions">
                <a className="btn btn-solid p-cta" href="#contact" data-service-link="Smart Building & Hospitality"><span className="btn-label">Discuss this service</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7" /></svg></a>
                <Link className="p-more" to="/services/smart-building-hospitality/">Explore Smart Building & Hospitality →</Link>
              </div>
            </div>
          </article>
        </div>
        <p className="services-note rv">Turnkey ICT or a single package. Scope is shaped around your facility, programme and approved vendor list.</p>
      </div>
    </section>
  );
}