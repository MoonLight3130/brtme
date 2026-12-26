import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import About from '../components/About';
import Services from '../components/Services';
import Process from '../components/Process';
import Sectors from '../components/Sectors';
import Partners from '../components/Partners';
import SplitCta from '../components/SplitCta';
import Contact from '../components/Contact';
import SeoHead from '../components/SeoHead';
import {
  buildOrganizationSchema,
  buildServiceItemListSchema,
  buildWebSiteSchema,
} from '../data/seo';
import { SERVICES_DATA } from '../data/services';

export default function HomePage() {
  const schemas = [
    buildOrganizationSchema(),
    buildWebSiteSchema(),
    buildServiceItemListSchema(
      SERVICES_DATA.map((s) => ({
        name: s.name,
        path: s.path,
        shortDesc: s.shortDesc,
      })),
    ),
  ];

  return (
    <>
      <SeoHead
        title="IT Infrastructure Solutions UAE | BR Technology"
        description="BR Technology delivers turnkey digital infrastructure, AI-ready data centres, cybersecurity, structured cabling, physical security, AV and smart buildings in the UAE."
        path="/"
        schemas={schemas}
      />
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Process />
      <Sectors />
      <Partners />
      <SplitCta />
      <Contact />
    </>
  );
}
