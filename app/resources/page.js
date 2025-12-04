import Header from '../../components/Header';
import Footer from '../../components/Footer';
import PageHero from '../../components/PageHero';

const resources = [
  {
    title: 'Founder Finance Readiness Kit',
    description: 'A checklist to prepare financial models, governance structures, and investor narratives ahead of fundraising.',
    format: 'PDF Guide',
    link: '#'
  },
  {
    title: 'Family Office Operating Manual',
    description: 'Blueprint for establishing purpose statements, investment committees, reporting cadence, and risk frameworks.',
    format: 'Template Pack',
    link: '#'
  },
  {
    title: 'Working Capital Heatmap Dashboard',
    description: 'Excel dashboard template to monitor debtor cycles, inventory turns, and bank limits in real-time.',
    format: 'Excel Toolkit',
    link: '#'
  }
];

const workshops = [
  {
    name: 'Capital Raising Strategy Lab',
    audience: 'Scale-up founders · CFOs',
    outcome: 'Pressure-test valuation assumptions and align capital mix with growth milestones.'
  },
  {
    name: 'Family Governance Immersion',
    audience: 'Family business principals · Next-gen leaders',
    outcome: 'Define shared mission, decision rights, and continuity charters.'
  },
  {
    name: 'Liquidity & Treasury Command Center',
    audience: 'Finance controllers · Treasury teams',
    outcome: 'Set up daily visibility dashboards and scenario levers for uncertain markets.'
  }
];

export const metadata = {
  title: 'Resources | Shree Financial Services Advisory'
};

export default function ResourcesPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          title="Resource Library"
          description="Frameworks, playbooks, and templates crafted from two decades of hands-on advisory to strengthen your financial decision-making."
          cta={{ label: 'Request Access Credentials', href: '/contact', tagline: 'Tools for Action' }}
        />

        <section>
          <p className="tag">Featured Playbooks</p>
          <div className="grid grid-3">
            {resources.map(({ title, description, format, link }) => (
              <article key={title} className="card" style={{ display: 'grid', gap: '14px' }}>
                <h3>{title}</h3>
                <p>{description}</p>
                <span style={{ fontWeight: 600, color: 'var(--color-primary)' }}>{format}</span>
                <a href={link} style={{ fontWeight: 600, color: 'var(--color-primary)' }}>
                  Download coming soon
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="card" style={{ display: 'grid', gap: '18px' }}>
          <p className="tag">Immersive Workshops</p>
          <div className="grid" style={{ gap: '26px' }}>
            {workshops.map(({ name, audience, outcome }) => (
              <article key={name}>
                <h3 style={{ fontSize: '1.3rem' }}>{name}</h3>
                <p><strong>Audience:</strong> {audience}</p>
                <p style={{ marginTop: '8px' }}><strong>Outcome:</strong> {outcome}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
