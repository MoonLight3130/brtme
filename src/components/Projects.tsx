import { images } from '../assets/images';
import type { CSSProperties } from 'react';

interface ProjectItem {
  className: string;
  delay?: string;
  service: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  idx: string;
  metric: string;
  title: string;
  scope: string;
  tags: string[];
}

const PROJECTS: ProjectItem[] = [
  {
    className: 'proj proj-feature rv',
    service: 'Smart Building & Hospitality',
    image: images.image10,
    alt: 'Aerial night view of the Jewel of the Creek development with illuminated towers around the water',
    width: 1430,
    height: 973,
    idx: 'P.01 · Hospitality',
    metric: '1000+ keys · 1,800 IPTV endpoints · 2,500 speakers',
    title: 'Jewel of the Creek · Phase 1',
    scope: 'Turnkey ICT for a 1000+ key hotel across five buildings: converged network architecture, HITV/IPTV and broadcast infrastructure, ballroom and meeting-room AV with complete automation, centralized background music, physical security and access control.',
    tags: ['Converged Network', 'IPTV / HITV', 'AV & BGM'],
  },
  {
    className: 'proj rv',
    delay: '.08s',
    service: 'Cybersecurity',
    image: images.image04,
    alt: 'DEWA cyber security operations hub with immersive dashboards and blue-lit workstations',
    width: 1440,
    height: 906,
    idx: 'P.02 · Utilities',
    metric: 'City-wide substation monitoring',
    title: 'DEWA Cyber Security Operations Hub',
    scope: 'Complete design and build including fit-out, with immersive narrow-pixel LED dashboards monitoring city-wide substations.',
    tags: ['Security', 'LED Dashboards', 'Design & Build'],
  },
  {
    className: 'proj rv',
    service: 'Data Center Design & Build',
    image: images.image11,
    alt: 'A data center server cabinet with teal status lighting against a deep blue background',
    width: 680,
    height: 1001,
    idx: 'P.03 · Data Center',
    metric: '1,200 sq m · 4.95 MW · 2017',
    title: 'DEWA / Moro Data Center Hub',
    scope: 'Network, wireless, collaboration and robust security for a cloud and colocation hub supporting smart-city services across the UAE and region.',
    tags: ['LAN & Wireless', 'Security', 'Cloud Context'],
  },
  {
    className: 'proj rv',
    delay: '.08s',
    service: 'Smart Building & Hospitality',
    image: images.image12,
    alt: 'Aerial view of The Royal Atlantis resort on Palm Jumeirah with pools and beachfront',
    width: 1430,
    height: 973,
    idx: 'P.04 · Hospitality',
    metric: '790+ keys · Palm Jumeirah',
    title: 'The Royal Atlantis',
    scope: 'Converged network, HITV/IPTV and broadcast infrastructure, ballroom and suite AV with complete automation, centralized music, physical security and access control.',
    tags: ['Converged Network', 'IPTV / HITV', 'Automation'],
  },
  {
    className: 'proj rv',
    delay: '.16s',
    service: 'AV, IPTV & Control Rooms',
    image: images.image13,
    alt: 'The Abu Dhabi Judicial Department building with its distinctive angular roof',
    width: 1430,
    height: 973,
    idx: 'P.05 · Government',
    metric: '100+ courtrooms',
    title: 'Abu Dhabi Judicial Department',
    scope: 'Courtroom AV with digital recording, videoconferencing and discussion systems, IPTV/signage endpoints, video walls, room scheduling and complete automation.',
    tags: ['Courtroom AV', 'Recording', 'Video Walls'],
  },
  {
    className: 'proj rv',
    service: 'Digital Infrastructure & ICT',
    image: images.image14,
    alt: 'Cisco Experience Center collaboration spaces, immersive rooms and smart devices',
    width: 1440,
    height: 973,
    idx: 'P.06 · Experience Center',
    metric: 'Middle East',
    title: 'Cisco Experience Center',
    scope: 'PoE lighting, automation controls, immersive projection, collaboration and hospitality spaces, smart parking and visitor management.',
    tags: ['Smart Building', 'Collaboration', 'IoT'],
  },
  {
    className: 'proj rv',
    delay: '.08s',
    service: 'AV, IPTV & Control Rooms',
    image: images.image15,
    alt: 'Emaar Network Operation Center with a curved video wall and operator desks',
    width: 1440,
    height: 686,
    idx: 'P.07 · Operations',
    metric: 'NOC · KPIs & analytics',
    title: 'Emaar Network Operation Center',
    scope: 'Complete design and build including fit-out: AV-over-IP, collaboration and huddle spaces, dashboards and analytics, managed operations support.',
    tags: ['NOC', 'AV over IP', 'Dashboards'],
  },
  {
    className: 'proj rv',
    delay: '.16s',
    service: 'Digital Infrastructure & ICT',
    image: images.image16,
    alt: 'DXC Technology signage on a landmark financial district building',
    width: 1440,
    height: 973,
    idx: 'P.08 · Fintech',
    metric: '7,000+ sq ft operations center',
    title: 'DXC Technology Fintech Project',
    scope: 'Design and build of the operations center: networking and security portfolio, cabling, physical security, SOC/NOC video walls, collaboration and call center.',
    tags: ['Network & Security', 'Cabling', 'SOC / NOC'],
  },
];

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="wrap">
        <div className="section-head">
          <div>
            <p className="eyebrow rv"><span className="sq"></span>Projects Delivered · Turnkey ICT</p>
            <h2 data-split>Selected work, <span className="grad-text">delivered end to end.</span></h2>
          </div>
          <p className="lede rv">Hotels, utilities, courts, experience centers and operations hubs: converged networks, security, AV and smart-building systems under one programme.</p>
        </div>

        <div className="proj-grid">
          {PROJECTS.map((project) => (
            <a
              key={project.idx}
              className={project.className}
              style={project.delay ? ({ '--d': project.delay } as CSSProperties) : undefined}
              href="#contact"
              data-service-link={project.service}
            >
              <img src={project.image} alt={project.alt} width={project.width} height={project.height} loading="lazy" />
              <div className="pr-top">
                <span className="pr-idx">{project.idx}</span>
                <span className="pr-arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 18L18 6M9 6h9v9" /></svg>
                </span>
              </div>
              <div className="pr-bottom">
                <p className="pr-metric">{project.metric}</p>
                <h3>{project.title}</h3>
                <p className="pr-scope">{project.scope}</p>
                <span className="pr-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </span>
              </div>
            </a>
          ))}
        </div>
        <p className="projects-note rv">Selected delivered projects from the BR Technology profile. Select a project to start a conversation about a similar scope.</p>
      </div>
    </section>
  );
}
