import Header from '../components/Header';
import Hero from '../components/Hero';
import ValuePillars from '../components/ValuePillars';
import ServicesGrid from '../components/ServicesGrid';
import InsightsPreview from '../components/InsightsPreview';
import Testimonial from '../components/Testimonial';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ValuePillars />
        <ServicesGrid />
        <InsightsPreview />
        <Testimonial />
      </main>
      <Footer />
    </>
  );
}
