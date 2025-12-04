export default function PageHero({ title, description, cta }) {
  return (
    <section className="card" style={{ display: 'grid', gap: '18px' }}>
      <p className="tag">{cta?.tagline ?? 'Strategic Advisory'}</p>
      <h1>{title}</h1>
      <p>{description}</p>
      {cta?.label && (
        <a className="button-primary" href={cta.href ?? '/contact'}>
          {cta.label}
        </a>
      )}
    </section>
  );
}
