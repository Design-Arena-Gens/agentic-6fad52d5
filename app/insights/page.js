import Header from '../../components/Header';
import Footer from '../../components/Footer';
import PageHero from '../../components/PageHero';

const articles = [
  {
    id: 'interest-rate-cycles',
    title: 'Navigating Interest Rate Cycles in 2024',
    synopsis:
      'Central banks in India and globally are signaling a plateau. We decode how CFOs can re-balance their capital stack and hedge exposure effectively.',
    keyPoints: [
      'Scenario modeling for RBI policy paths and impact on debt service ratios.',
      'Negotiating covenants and pricing grids with lending partners.',
      'Deploying interest rate swaps and treasury instruments for protection.'
    ]
  },
  {
    id: 'family-office-governance',
    title: 'Family Office Governance Blueprints',
    synopsis:
      'Institutionalizing heritage with modern governance requires clarity of purpose, process, and people. We outline the must-have elements.',
    keyPoints: [
      'Designing charters that align family values with investment policy.',
      'Constructing decision rights, conflict resolution, and reporting cadence.',
      'Technology stack recommendations for consolidated oversight.'
    ]
  },
  {
    id: 'working-capital-diagnostics',
    title: 'Working Capital Diagnostics for Export-Led Firms',
    synopsis:
      'Volatile forex and supply chain cycles demand real-time working capital intelligence. Here is the diagnostic toolkit we use with clients.',
    keyPoints: [
      'Cash conversion cycle benchmarks across industry peers.',
      'Inventory and receivables early warning indicators.',
      'Leveraging trade finance instruments and ECA programs.'
    ]
  }
];

const perspective = [
  {
    label: 'Quarterly Macro Briefs',
    detail: 'Concise dashboards and commentary on GDP growth, inflation, fiscal dynamics, and credit spreads relevant to board discussions.'
  },
  {
    label: 'Sector Deep Dives',
    detail: 'Customized reports on manufacturing, renewables, healthcare, and tech-enabled services to inform expansion strategies.'
  },
  {
    label: 'Leadership Roundtables',
    detail: 'Closed-door sessions featuring policy makers, investors, and industry operators to exchange intelligence.'
  }
];

export const metadata = {
  title: 'Insights | Shree Financial Services Advisory'
};

export default function InsightsPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          title="Intelligence & Perspective"
          description="Our advisory is anchored in rigorous research. Explore curated insights designed to help leadership teams anticipate and respond to shifts before they materialize."
          cta={{ label: 'Subscribe to Insight Briefs', href: '/contact', tagline: 'Keep Learning' }}
        />

        <section style={{ display: 'grid', gap: '24px' }}>
          <p className="tag">Latest Articles</p>
          <div className="grid" style={{ gap: '28px' }}>
            {articles.map(({ id, title, synopsis, keyPoints }) => (
              <article id={id} key={id} className="card" style={{ display: 'grid', gap: '16px' }}>
                <h2 style={{ fontSize: '1.6rem' }}>{title}</h2>
                <p>{synopsis}</p>
                <ul style={{ display: 'grid', gap: '10px', color: 'var(--color-muted)' }}>
                  {keyPoints.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="card" style={{ display: 'grid', gap: '18px' }}>
          <p className="tag">Thought Leadership Channels</p>
          <div className="grid" style={{ gap: '22px' }}>
            {perspective.map(({ label, detail }) => (
              <article key={label}>
                <h3>{label}</h3>
                <p>{detail}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
