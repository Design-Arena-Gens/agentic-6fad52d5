import Link from 'next/link';

const services = [
  {
    title: 'Corporate & Growth Finance',
    description:
      'Debt syndication, working capital optimization, project finance, and cash flow modeling for expansion-ready businesses.',
    href: '/services#corporate-finance'
  },
  {
    title: 'Wealth & Estate Advisory',
    description:
      'Portfolio architecture, multi-asset allocation, succession planning, and governance frameworks for families and professionals.',
    href: '/services#wealth-advisory'
  },
  {
    title: 'Investment Banking Support',
    description:
      'Deal structuring, valuation insights, investor readiness, and strategic partnerships for mergers, acquisitions, and exits.',
    href: '/services#investment-banking'
  }
];

export default function ServicesGrid() {
  return (
    <section>
      <p className="tag">Advisory Spectrum</p>
      <h2>Tailored Services for Complex Financial Decisions</h2>
      <div className="grid grid-3">
        {services.map(({ title, description, href }) => (
          <article key={title} className="card" style={{ display: 'grid', gap: '16px' }}>
            <h3>{title}</h3>
            <p>{description}</p>
            <Link href={href} style={{ fontWeight: 600, color: 'var(--color-primary)' }}>
              Learn more →
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
