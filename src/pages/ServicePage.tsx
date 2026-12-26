import { Link, Navigate, useParams } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import SeoHead from '../components/SeoHead';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildOrganizationSchema,
  buildServiceSchema,
} from '../data/seo';
import { SERVICES_DATA, getServiceBySlug } from '../data/services';
import { INSIGHTS_DATA } from '../data/insights';

export default function ServicePage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;

  if (!service) {
    return <Navigate to="/" replace />;
  }

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/#services' },
    { name: service.name, path: service.path },
  ];

  const relatedServices = service.relatedSlugs
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const relatedInsights = INSIGHTS_DATA.filter(
    (article) => article.relatedServiceSlug === service.slug,
  );

  const schemas = [
    buildOrganizationSchema(),
    buildBreadcrumbSchema(breadcrumbs),
    buildServiceSchema({
      name: service.name,
      description: service.seoDescription,
      path: service.path,
      serviceType: service.primaryKeyword,
    }),
    buildFaqSchema(service.faqs),
  ];

  return (
    <>
      <SeoHead
        title={service.seoTitle}
        description={service.seoDescription}
        path={service.path}
        schemas={schemas}
      />

      <section className="page-hero" id="top">
        <div className="wrap">
          <Breadcrumbs items={breadcrumbs} />
          <p className="eyebrow rv">
            <span className="sq"></span>Service · {service.num}
          </p>
          <h1 data-split>
            {service.h1Lead} <span className="grad-text">{service.h1Accent}</span>
          </h1>
          <p className="page-hero-sub rv">{service.heroSummary}</p>
          <div className="hero-ctas rv">
            <Link
              className="btn btn-solid"
              to={`/contact/?service=${encodeURIComponent(service.formValue)}`}
            >
              <span className="btn-label">Discuss {service.name}</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 12h15M13 5l7 7-7 7" />
              </svg>
            </Link>
            <Link className="btn btn-outline" to="/#services">
              <span className="btn-label">All 8 services</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="sd-section sd-light">
        <div className="wrap">
          <div className="sd-two-col">
            <div className="sd-block rv">
              <p className="eyebrow"><span className="sq"></span>The Challenge</p>
              <h2>{service.challengeHeading}</h2>
              {service.challengeParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="sd-block rv">
              <p className="eyebrow"><span className="sq"></span>The BR Technology Approach</p>
              <h2>{service.solutionHeading}</h2>
              {service.solutionParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <p className="sd-outcome">
                <strong>Outcome:</strong> {service.outcome}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sd-section sd-navy">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow rv"><span className="sq"></span>Capabilities</p>
              <h2 data-split>What we <span className="grad-text">engineer & deliver.</span></h2>
            </div>
            <p className="lede rv">
              Standards-led engineering tailored around your facility, programme and approved vendor list.
            </p>
          </div>

          <div className="sd-cap-grid">
            {service.capabilities.map((cap, idx) => (
              <article className="sd-cap-card rv" key={cap.title}>
                <span className="sd-cap-idx">0{idx + 1}</span>
                <h3>{cap.title}</h3>
                <p>{cap.detail}</p>
                <ul>
                  {cap.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="sd-meta-strip rv">
            <div>
              <span className="sd-meta-label">Standards & Frameworks</span>
              <div className="sd-chips">
                {service.standards.map((std) => (
                  <span className="sd-chip" key={std}>{std}</span>
                ))}
              </div>
            </div>
            <div>
              <span className="sd-meta-label">Ecosystem Partners</span>
              <div className="sd-chips">
                {service.partners.map((partner) => (
                  <span className="sd-chip" key={partner}>{partner}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sd-section sd-light">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow rv"><span className="sq"></span>Sector Relevance</p>
              <h2 data-split>Where this <span className="grad-text">applies.</span></h2>
            </div>
            <Link className="btn btn-outline-dark rv" to="/sectors/">
              <span className="btn-label">Explore all sectors</span>
            </Link>
          </div>

          <div className="sd-sector-grid">
            {service.sectors.map((sec) => (
              <div className="sd-sector-card rv" key={sec.name}>
                <h3>{sec.name}</h3>
                <p>{sec.relevance}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sd-section sd-white">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow rv"><span className="sq"></span>Frequently Asked Questions</p>
              <h2 data-split>Common project <span className="grad-text">questions.</span></h2>
            </div>
          </div>

          <div className="faq-list">
            {service.faqs.map((faq) => (
              <details className="faq-item rv" key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="sd-section sd-light">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow rv"><span className="sq"></span>Related Infrastructure Services</p>
              <h2 data-split>Converged <span className="grad-text">capabilities.</span></h2>
            </div>
            <Link
              className="btn btn-solid rv"
              to={`/contact/?service=${encodeURIComponent(service.formValue)}`}
            >
              <span className="btn-label">Request consultation</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 12h15M13 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="sd-related-grid">
            {relatedServices.map((rel) => (
              <Link className="sd-related-card rv" key={rel.slug} to={rel.path}>
                <span className="sd-cap-idx">{rel.num}</span>
                <h3>{rel.name}</h3>
                <p>{rel.shortDesc}</p>
                <span className="sd-link-more">Explore service →</span>
              </Link>
            ))}
          </div>

          {relatedInsights.length > 0 && (
            <div className="sd-insights-box rv">
              <p className="sd-meta-label">Related Insights</p>
              <div className="sd-insights-links">
                {relatedInsights.map((ins) => (
                  <Link key={ins.slug} to={ins.path}>
                    {ins.title} →
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="sd-all-services rv">
            <p className="sd-meta-label">All BR Technology Services</p>
            <div className="sd-chips">
              {SERVICES_DATA.map((s) => (
                <Link
                  key={s.slug}
                  to={s.path}
                  className={`sd-chip-link${s.slug === service.slug ? ' is-current' : ''}`}
                >
                  {s.num} · {s.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
