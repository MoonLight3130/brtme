import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import Contact from '../components/Contact';
import SeoHead from '../components/SeoHead';
import { buildBreadcrumbSchema, buildOrganizationSchema } from '../data/seo';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const serviceParam = searchParams.get('service');

  useEffect(() => {
    if (!serviceParam) return;
    const select = document.getElementById('f-service') as HTMLSelectElement | null;
    if (!select) return;
    const hasOption = Array.from(select.options).some((opt) => opt.value === serviceParam || opt.text === serviceParam);
    if (hasOption) {
      select.value = serviceParam;
    }
  }, [serviceParam]);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact/' },
  ];

  return (
    <>
      <SeoHead
        title="Contact BR Technology UAE | Request a Consultation"
        description="Contact BR Technology at info@brtme.com or +971 50 550 3091 to discuss data centre builds, ICT integration, cybersecurity, cabling, AV or smart buildings."
        path="/contact/"
        schemas={[buildOrganizationSchema(), buildBreadcrumbSchema(breadcrumbs)]}
      />

      <section className="page-hero" id="top">
        <div className="wrap">
          <Breadcrumbs items={breadcrumbs} />
          <p className="eyebrow rv"><span className="sq"></span>Contact Us</p>
          <h1 data-split>Start the <span className="grad-text">conversation.</span></h1>
          <p className="page-hero-sub rv">
            Tell us about your facility, programme or technical requirements across the UAE and Middle East. Our engineering team will respond with next steps.
          </p>
        </div>
      </section>

      <Contact />
    </>
  );
}
