import { useEffect } from 'react';
import HeroSlider from '../v2/HeroSlider';
import {
  TrustBar, AboutStrip, ServicesGrid, Industries, Work, SolutionsTech, Reviews, ContactBand,
} from '../v2/Sections';

export default function Home() {
  useEffect(() => {
    document.title = 'NYABIX | Performance-Led AI & Software Consultancy';
  }, []);

  return (
    <main id="main-content" tabIndex={-1}>
      <HeroSlider />
      <TrustBar />
      <AboutStrip />
      <ServicesGrid />
      {/* <AiBand /> */}
      <Industries />
      <Work />
      {/* <Clients /> */}
      <SolutionsTech />
      <Reviews />
      <ContactBand />
    </main>
  );
}
