import Breadcrumbs from '../components/Breadcrumbs';
import About from '../components/About';
import Process from '../components/Process';
import Partners from '../components/Partners';
import SplitCta from '../components/SplitCta';
import SeoHead from '../components/SeoHead';
import { buildBreadcrumbSchema, buildOrganizationSchema } from '../data/seo';

export default function AboutPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about/' },
  ];

  return (
    <>
      <SeoHead
        title="About BR Technology UAE | Digital Infrastructure Partner"
        description="BR Technology integrates digital infrastructure, data centre facilities and building technology across the UAE and Middle East, from consultancy to lifecycle care."
        path="/about/"
        schemas={[buildOrganizationSchema(), buildBreadcrumbSchema(breadcrumbs)]}
      />

      <section className="page-hero" id="top">
        <div className="wrap">
          <Breadcrumbs items={breadcrumbs} />
          <p className="eyebrow rv"><span className="sq"></span>About BR Technology</p>
          <h1 data-split>One accountable partner from <span className="grad-text">design to operations.</span></h1>
          <p className="page-hero-sub rv">
            We integrate digital infrastructure, data centre facilities and building technology for enterprises, governments, hospitality and critical facilities across the Middle East.
          </p>
        </div>
      </section>

      <About />
      <Process />
      <Partners />
      <SplitCta />
    </>
  );
}
