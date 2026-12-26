import { Analytics } from '@vercel/analytics/react';
import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Services from './components/Services';
import Process from './components/Process';
import Sectors from './components/Sectors';
import Partners from './components/Partners';
import SplitCta from './components/SplitCta';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useSiteInteractions } from './hooks/useSiteInteractions';

export default function App() {
  useSiteInteractions();

  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Process />

        <Sectors />
        <Partners />
        <SplitCta />
        <Contact />
      </main>
      <Footer />
      <Analytics />
    </>
  );
}
