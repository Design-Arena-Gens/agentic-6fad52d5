import Link from 'next/link';

export default function Hero() {
  return (
    <section className="hero card" style={{ display: 'grid', gap: '28px', alignItems: 'center' }}>
      <div>
        <p className="tag">Purpose-Led Financial Advisory</p>
        <h1>Championing Financial Confidence for Growth-Focused Leaders</h1>
        <p>
          Shree Financial Services Advisory partners with founders, family offices, and professionals to
          architect resilient wealth strategies, unlock funding pathways, and cultivate disciplined financial
          operations.
        </p>
        <div style={{ display: 'flex', gap: '16px', marginTop: '32px' }}>
          <Link href="/contact" className="button-primary">
            Book a Discovery Call
          </Link>
          <Link
            href="/services"
            style={{ fontWeight: 600, color: 'var(--color-primary)', alignSelf: 'center' }}
          >
            Explore Services
          </Link>
        </div>
      </div>
      <div className="card" style={{ background: 'rgba(22, 76, 129, 0.08)', border: 'none' }}>
        <h3 style={{ color: 'var(--color-primary)' }}>At a glance</h3>
        <ul style={{ listStyle: 'none', display: 'grid', gap: '16px', marginTop: '12px' }}>
          <li>
            <strong>₹1,200 Cr</strong>
            <p>Capital facilitated across debt, equity, and structured instruments.</p>
          </li>
          <li>
            <strong>18+ Years</strong>
            <p>Pragmatic insights from real-world banking, corporate finance, and wealth leadership roles.</p>
          </li>
          <li>
            <strong>120+ Clients</strong>
            <p>Diverse portfolio of scale-ups, family businesses, and cross-border investors.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
