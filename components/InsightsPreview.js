import Link from 'next/link';

const insights = [
  {
    title: 'Navigating Interest Rate Cycles in 2024',
    summary: 'A playbook for CFOs recalibrating their capital structure amidst shifting monetary policy signals.',
    href: '/insights#interest-rate-cycles'
  },
  {
    title: 'Family Office Governance Blueprints',
    summary: 'Key frameworks to institutionalize decision-making and inter-generational wealth continuity.',
    href: '/insights#family-office-governance'
  },
  {
    title: 'Working Capital Diagnostics for Export-Led Firms',
    summary: 'Benchmarks and red flags for trade-heavy companies optimizing supply chain finance.',
    href: '/insights#working-capital-diagnostics'
  }
];

export default function InsightsPreview() {
  return (
    <section>
      <p className="tag">Intelligence Hub</p>
      <h2>Insights to Stay Ahead of Financial Complexity</h2>
      <div className="grid grid-3">
        {insights.map(({ title, summary, href }) => (
          <article key={title} className="card" style={{ display: 'grid', gap: '16px' }}>
            <h3>{title}</h3>
            <p>{summary}</p>
            <Link href={href} style={{ fontWeight: 600, color: 'var(--color-primary)' }}>
              Read article →
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
