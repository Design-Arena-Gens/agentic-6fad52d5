import Header from '../../components/Header';
import Footer from '../../components/Footer';
import PageHero from '../../components/PageHero';
import ContactForm from '../../components/ContactForm';

export const metadata = {
  title: 'Contact | Shree Financial Services Advisory'
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          title="Let’s Architect Your Next Financial Leap"
          description="Share your immediate priorities and our advisory team will align the right expertise, whether you are exploring capital raise, consolidating wealth, or preparing for a strategic transaction."
          cta={{ label: 'Call +91 98111 23456', href: 'tel:+919811123456', tagline: 'Trusted Guidance' }}
        />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
