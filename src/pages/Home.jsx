import HeroSection from '../components/HeroSection';
import FeaturedProject from '../components/FeaturedProject';
import ContactSection from '../components/ContactSection';

export default function Home() {
  return (
    <main id="home-page">
      <HeroSection />
      <FeaturedProject />
      <ContactSection />
    </main>
  );
}
