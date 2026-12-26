import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import SeoHead from '../components/SeoHead';
import { buildBreadcrumbSchema, buildOrganizationSchema } from '../data/seo';

const SECTORS = [
  {
    idx: '01',
    name: 'Enterprise',
    focus: 'ICT · Smart Campuses',
    desc: 'Smart offices, regional headquarters and multi-building campuses with converged networks, BMS, collaboration and physical security built on an IP backbone.',
    serviceSlug: 'digital-infrastructure-ict',
    serviceName: 'Digital Infrastructure & ICT',
  },
  {
    idx: '02',
    name: 'Government',
    focus: 'Critical Infrastructure',
    desc: 'Cyber operations hubs, courtrooms and critical infrastructure monitoring with security, ergonomics and resilience designed into every layer.',
    serviceSlug: 'cybersecurity',
    serviceName: 'Cybersecurity',
  },
  {
    idx: '03',
    name: 'Banking & Finance',
    focus: 'NOC / SOC · Resilience',
    desc: 'Operations centres, redundant networks, identity governance and resilient infrastructure for institutions where trust and uptime are the product.',
    serviceSlug: 'network-and-wireless',
    serviceName: 'Network & Wireless',
  },
  {
    idx: '04',
    name: 'Data Centres & Hyperscalers',
    focus: 'Power · Cooling · DCIM',
    desc: 'AI-ready facilities, hyperscale white space, edge and containerised data centres, plus the power, precision cooling and operations to keep them available.',
    serviceSlug: 'data-centre-design-and-build',
    serviceName: 'Data Centre Design & Build',
  },
  {
    idx: '05',
    name: 'Hospitality & Healthcare',
    focus: 'Guest Experience · GRMS',
    desc: '1,000+ key hotels and healthcare facilities with converged networks, HITV/IPTV, guest room automation, ballroom AV and physical security delivered as turnkey ICT.',
    serviceSlug: 'smart-building-hospitality',
    serviceName: 'Smart Building & Hospitality',
  },
];

export default function SectorsPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Sectors', path: '/sectors/' },
  ];

  return (
    <>
      <SeoHead
        title="Sectors We Serve in the UAE | BR Technology"
        description="Turnkey ICT, ELV, data centre and smart-building infrastructure for Enterprise, Government, Banking, Hyperscalers and Hospitality across the UAE."
        path="/sectors/"
        schemas={[buildOrganizationSchema(), buildBreadcrumbSchema(breadcrumbs)]}
      />

      <section className="page-hero" id="top">
        <div className="wrap">
          <Breadcrumbs items={breadcrumbs} />
          <p className="eyebrow rv"><span className="sq"></span>Sectors · 5</p>
          <h1 data-split>Built for environments where <span className="grad-text">failure is visible.</span></h1>
          <p className="page-hero-sub rv">
            The same converged platform, shaped around what each sector cannot afford to lose: guest experience, public safety, uptime or trust.
          </p>
        </div>
      </section>

      <section className="sd-section sd-light">
        <div className="wrap">
          <div className="sd-related-grid">
            {SECTORS.map((sec) => (
              <div className="sd-related-card rv" key={sec.idx}>
                <span className="sd-cap-idx">{sec.idx} · {sec.focus}</span>
                <h2>{sec.name}</h2>
                <p>{sec.desc}</p>
                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '14px' }}>
                  <Link className="sd-link-more" to={`/services/${sec.serviceSlug}/`}>
                    {sec.serviceName} →
                  </Link>
                  <Link
                    className="sd-link-more"
                    to={`/contact/?service=${encodeURIComponent(sec.serviceName)}`}
                  >
                    Discuss project →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
