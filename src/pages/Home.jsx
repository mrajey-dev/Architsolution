import { Hero } from '../components/Hero';
import { MediaFeedStrip } from '../components/MediaFeedStrip';
import { About } from '../components/About';
import { VisionMission } from '../components/VisionMission';
import { Services } from '../components/Services';
import { Technology } from '../components/Technology';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { Process } from '../components/Process';
import { Projects } from '../components/Projects';
import { Stats } from '../components/Stats';
import { Testimonials } from '../components/Testimonials';
import { MediaShowcase } from '../components/MediaShowcase';
import { CTA } from '../components/CTA';
import { Contact } from '../components/Contact';

export const Home = () => {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', overflowX: 'hidden' }}>
      <main>
        <Hero />
        <MediaFeedStrip />
        <About />
        <VisionMission />
        <Services />
        <Technology />
        <WhyChooseUs />
        <Process />
        <Projects />
        <MediaShowcase />
        <Stats />
        <Testimonials />
        <CTA />
        <Contact />
      </main>
    </div>
  );
};
