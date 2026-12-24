import { images } from '../assets/images';
import type { CSSProperties } from 'react';

export default function Projects() {
  return (
        <section className="projects" id="projects">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="eyebrow rv"><span className="sq"></span>Projects Delivered — Turnkey ICT</p>
                <h2 data-split>Selected work, <span className="grad-text">delivered end to end.</span></h2>
              </div>
              <p className="lede rv">Hotels, utilities, courts, experience centers and operations hubs — converged networks, security, AV and smart-building systems under one programme.</p>
            </div>

            <div className="proj-grid">
              <a className="proj feature rv" href="#contact" data-service-link="Smart Building &amp; Hospitality">
                <img src={images.image10} alt="Aerial night view of the Jewel of the Creek development with illuminated towers around the water" width="1430" height="973" loading="lazy" />
                <span className="pr-idx">P.01 — Hospitality</span>
                <span className="pr-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 18L18 6M9 6h9v9"/></svg></span>
                <p className="pr-metric">1000+ keys · 1,800 IPTV endpoints · 2,500 speakers</p>
                <h3>Jewel of the Creek — Phase 1</h3>
                <p className="pr-scope">Turnkey ICT for a 1000+ key hotel across five buildings: converged network architecture, HITV/IPTV and broadcast infrastructure, ballroom and meeting-room AV with complete automation, centralized background music, physical security and access control.</p>
                <span className="pr-tags"><span>Converged Network</span><span>IPTV / HITV</span><span>AV &amp; BGM</span><span>Physical Security</span></span>
              </a>

              <a className="proj rv" style={{ '--d': '.08s' } as CSSProperties} href="#contact" data-service-link="Cybersecurity">
                <img src={images.image04} alt="DEWA cyber security operations hub with immersive dashboards and blue-lit workstations" width="1440" height="906" loading="lazy" />
                <span className="pr-idx">P.02 — Utilities</span>
                <span className="pr-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 18L18 6M9 6h9v9"/></svg></span>
                <p className="pr-metric">City-wide substation monitoring</p>
                <h3>DEWA Cyber Security Operations Hub</h3>
                <p className="pr-scope">Complete design and build including fit-out, with immersive narrow-pixel LED dashboards monitoring city-wide substations.</p>
                <span className="pr-tags"><span>Security Operations</span><span>LED Dashboards</span><span>Design &amp; Build</span></span>
              </a>

              <a className="proj rv" href="#contact" data-service-link="Data Center Design &amp; Build">
                <img src={images.image11} alt="A data center server cabinet with teal status lighting against a deep blue background" width="680" height="1001" loading="lazy" />
                <span className="pr-idx">P.03 — Data Center</span>
                <span className="pr-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 18L18 6M9 6h9v9"/></svg></span>
                <p className="pr-metric">1,200 sq m · 4.95 MW · 2017</p>
                <h3>DEWA / Moro Data Center Hub</h3>
                <p className="pr-scope">Network, wireless, collaboration and robust security for a cloud and colocation hub supporting smart-city services across the UAE and region.</p>
                <span className="pr-tags"><span>LAN &amp; Wireless</span><span>Security</span><span>Cloud Context</span></span>
              </a>

              <a className="proj rv" style={{ '--d': '.08s' } as CSSProperties} href="#contact" data-service-link="Smart Building &amp; Hospitality">
                <img src={images.image12} alt="Aerial view of The Royal Atlantis resort on Palm Jumeirah with pools and beachfront" width="1430" height="973" loading="lazy" />
                <span className="pr-idx">P.04 — Hospitality</span>
                <span className="pr-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 18L18 6M9 6h9v9"/></svg></span>
                <p className="pr-metric">790+ keys · Palm Jumeirah</p>
                <h3>The Royal Atlantis</h3>
                <p className="pr-scope">Converged network, HITV/IPTV and broadcast infrastructure, ballroom and suite AV with complete automation, centralized music, physical security and access control.</p>
                <span className="pr-tags"><span>Converged Network</span><span>IPTV / HITV</span><span>Automation</span></span>
              </a>

              <a className="proj rv" style={{ '--d': '.16s' } as CSSProperties} href="#contact" data-service-link="AV, IPTV &amp; Control Rooms">
                <img src={images.image13} alt="The Abu Dhabi Judicial Department building with its distinctive angular roof" width="1430" height="973" loading="lazy" />
                <span className="pr-idx">P.05 — Government</span>
                <span className="pr-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 18L18 6M9 6h9v9"/></svg></span>
                <p className="pr-metric">100+ courtrooms</p>
                <h3>Abu Dhabi Judicial Department</h3>
                <p className="pr-scope">Courtroom AV with digital recording, videoconferencing and discussion systems, IPTV/signage endpoints, video walls, room scheduling and complete automation.</p>
                <span className="pr-tags"><span>Courtroom AV</span><span>Recording</span><span>Video Walls</span></span>
              </a>

              <a className="proj rv" href="#contact" data-service-link="Digital Infrastructure &amp; ICT">
                <img src={images.image14} alt="Cisco Experience Center collaboration spaces, immersive rooms and smart devices" width="1440" height="973" loading="lazy" />
                <span className="pr-idx">P.06 — Experience Center</span>
                <span className="pr-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 18L18 6M9 6h9v9"/></svg></span>
                <p className="pr-metric">Middle East</p>
                <h3>Cisco Experience Center</h3>
                <p className="pr-scope">PoE lighting, automation controls, immersive projection, collaboration and hospitality spaces, smart parking and visitor management.</p>
                <span className="pr-tags"><span>Smart Building</span><span>Collaboration</span><span>IoT</span></span>
              </a>

              <a className="proj rv" style={{ '--d': '.08s' } as CSSProperties} href="#contact" data-service-link="AV, IPTV &amp; Control Rooms">
                <img src={images.image15} alt="Emaar Network Operation Center with a curved video wall and operator desks" width="1440" height="686" loading="lazy" />
                <span className="pr-idx">P.07 — Operations</span>
                <span className="pr-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 18L18 6M9 6h9v9"/></svg></span>
                <p className="pr-metric">NOC · KPIs &amp; analytics</p>
                <h3>Emaar Network Operation Center</h3>
                <p className="pr-scope">Complete design and build including fit-out: AV-over-IP, collaboration and huddle spaces, dashboards and analytics, managed operations support.</p>
                <span className="pr-tags"><span>NOC</span><span>AV over IP</span><span>Dashboards</span></span>
              </a>

              <a className="proj rv" style={{ '--d': '.16s' } as CSSProperties} href="#contact" data-service-link="Digital Infrastructure &amp; ICT">
                <img src={images.image16} alt="DXC Technology signage on a landmark financial district building" width="1440" height="973" loading="lazy" />
                <span className="pr-idx">P.08 — Fintech</span>
                <span className="pr-arrow"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 18L18 6M9 6h9v9"/></svg></span>
                <p className="pr-metric">7,000+ sq ft operations center</p>
                <h3>DXC Technology Fintech Project</h3>
                <p className="pr-scope">Design and build of the operations center: networking and security portfolio, cabling, physical security, SOC/NOC video walls, collaboration and call center.</p>
                <span className="pr-tags"><span>Network &amp; Security</span><span>Cabling</span><span>SOC / NOC</span></span>
              </a>
            </div>
            <p className="projects-note rv">Selected delivered projects from the BR Technology profile. Select a project to start a conversation about a similar scope.</p>
          </div>
        </section>
  );
}
