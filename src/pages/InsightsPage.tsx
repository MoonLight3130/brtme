import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import SeoHead from '../components/SeoHead';
import { INSIGHTS_DATA } from '../data/insights';
import { buildBreadcrumbSchema, buildOrganizationSchema } from '../data/seo';

export default function InsightsPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Insights', path: '/insights/' },
  ];

  return (
    <>
      <SeoHead
        title="Infrastructure & Engineering Insights | BR Technology"
        description="Technical guides on AI-ready data centres, TIA-942 structured cabling, cybersecurity, ISO 11064 control rooms and smart buildings in the UAE."
        path="/insights/"
        schemas={[buildOrganizationSchema(), buildBreadcrumbSchema(breadcrumbs)]}
      />

      <section className="page-hero" id="top">
        <div className="wrap">
          <Breadcrumbs items={breadcrumbs} />
          <p className="eyebrow rv"><span className="sq"></span>Insights · {INSIGHTS_DATA.length}</p>
          <h1 data-split>Engineering notes & <span className="grad-text">infrastructure guides.</span></h1>
          <p className="page-hero-sub rv">
            Practical technical perspectives on data centre design, structured cabling, enterprise networking, cybersecurity and smart buildings across the Middle East.
          </p>
        </div>
      </section>

      <section className="sd-section sd-light">
        <div className="wrap">
          <div className="sd-related-grid">
            {INSIGHTS_DATA.map((article) => (
              <Link className="sd-related-card rv" key={article.slug} to={article.path}>
                <span className="sd-cap-idx">{article.category} · {article.readTime}</span>
                <h2>{article.title}</h2>
                <p>{article.excerpt}</p>
                <span className="sd-link-more">Read article →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
