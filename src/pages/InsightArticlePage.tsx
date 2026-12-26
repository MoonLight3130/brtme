import { Link, Navigate, useParams } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import SeoHead from '../components/SeoHead';
import { getInsightBySlug, INSIGHTS_DATA } from '../data/insights';
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildOrganizationSchema,
} from '../data/seo';

export default function InsightArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getInsightBySlug(slug) : undefined;

  if (!article) {
    return <Navigate to="/insights/" replace />;
  }

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Insights', path: '/insights/' },
    { name: article.title, path: article.path },
  ];

  const schemas = [
    buildOrganizationSchema(),
    buildBreadcrumbSchema(breadcrumbs),
    buildArticleSchema({
      title: article.title,
      description: article.seoDescription,
      path: article.path,
      datePublished: article.datePublished,
      dateModified: article.dateModified,
      category: article.category,
    }),
  ];

  const moreArticles = INSIGHTS_DATA.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <>
      <SeoHead
        title={article.seoTitle}
        description={article.seoDescription}
        path={article.path}
        ogType="article"
        schemas={schemas}
      />

      <section className="page-hero" id="top">
        <div className="wrap">
          <Breadcrumbs items={breadcrumbs} />
          <p className="eyebrow rv">
            <span className="sq"></span>{article.category} · {article.readTime}
          </p>
          <h1 data-split>{article.title}</h1>
          <p className="page-hero-sub rv">{article.excerpt}</p>
        </div>
      </section>

      <article className="sd-section sd-light">
        <div className="wrap article-wrap">
          <div className="article-body">
            {article.sections.map((sec) => (
              <section className="article-sec rv" key={sec.heading}>
                <h2>{sec.heading}</h2>
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
                {sec.bullets && (
                  <ul>
                    {sec.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="article-cta-box rv">
              <p className="sd-meta-label">Related Service</p>
              <h3>Need support with {article.relatedServiceName}?</h3>
              <p>
                Speak with our UAE engineering team to review scope, standards compliance and delivery timelines.
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '16px' }}>
                <Link className="btn btn-solid" to={`/services/${article.relatedServiceSlug}/`}>
                  <span className="btn-label">Explore {article.relatedServiceName}</span>
                </Link>
                <Link
                  className="btn btn-outline-dark"
                  to={`/contact/?service=${encodeURIComponent(article.relatedServiceName)}`}
                >
                  <span className="btn-label">Request consultation</span>
                </Link>
              </div>
            </div>
          </div>

          <aside className="article-aside">
            <div className="sd-cap-card">
              <span className="sd-cap-idx">More Insights</span>
              <div className="article-more-list">
                {moreArticles.map((other) => (
                  <Link key={other.slug} to={other.path}>
                    <span className="article-more-cat">{other.category}</span>
                    <span>{other.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}
