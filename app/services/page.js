import Header from '../../components/Header';
import Footer from '../../components/Footer';
import PageHero from '../../components/PageHero';

const services = [
  {
    id: 'corporate-finance',
    title: 'Corporate & Growth Finance',
    bullets: [
      'Debt structuring, refinancing, and syndication with leading banks and NBFCs.',
      'Project finance advisory across infrastructure, logistics, healthcare, and renewable energy.',
      'Treasury optimization, liquidity management, and stress testing for expansion plans.',
      'Policy advisory and regulatory navigation for sector-specific incentives.'
    ]
  },
  {
    id: 'wealth-advisory',
    title: 'Wealth & Estate Advisory',
    bullets: [
      'Goal-based asset allocation across equity, debt, alternates, and global instruments.',
      'Trust structures, estate planning, and succession protocols for family enterprises.',
      'Risk profiling, scenario planning, and behavioral finance coaching for decision resilience.',
      'Consolidated reporting and governance dashboards for family offices.'
    ]
  },
  {
    id: 'investment-banking',
    title: 'Investment Banking Support',
    bullets: [
      'Full-stack transaction support for mergers, acquisitions, divestitures, and carve-outs.',
      'Investor readiness sprints covering data rooms, pitch narrative, and diligence preparation.',
      'Valuations, fairness opinions, and strategic option analysis to guide negotiations.',
      'Post-deal integration roadmaps and performance monitoring frameworks.'
    ]
  }
];

const accelerators = [
  'Financial health diagnostics and KPI benchmarking within 21 days.',
  'Embedded collaboration with in-house teams through fractional CFO engagements.',
  'Partner network of legal, tax, and sector experts to accelerate execution.',
  'Digital tooling stack for cash flow tracking, board reporting, and scenario modeling.'
];

export const metadata = {
  title: 'Services | Shree Financial Services Advisory'
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          title="Advisory Programs Built for Momentum"
          description="Our team integrates strategic financial insight with pragmatic execution to unlock capital, create wealth, and de-risk critical decisions for your enterprise and family."
          cta={{ label: 'Schedule Strategy Session', href: '/contact', tagline: 'Partnership in Action' }}
        />

        <section style={{ display: 'grid', gap: '18px' }}>
          <p className="tag">Signature Offerings</p>
          <div className="grid" style={{ gap: '36px' }}>
            {services.map(({ id, title, bullets }) => (
              <article id={id} key={id} className="card" style={{ display: 'grid', gap: '16px' }}>
                <h2 style={{ fontSize: '1.8rem' }}>{title}</h2>
                <ul style={{ display: 'grid', gap: '12px', color: 'var(--color-muted)' }}>
                  {bullets.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="card" style={{ display: 'grid', gap: '16px' }}>
          <p className="tag">Acceleration Enablers</p>
          <h2 style={{ fontSize: '2rem' }}>How We Deliver Compounded Value</h2>
          <ul style={{ display: 'grid', gap: '12px', color: 'var(--color-muted)' }}>
            {accelerators.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
