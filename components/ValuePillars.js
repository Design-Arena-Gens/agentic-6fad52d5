const pillars = [
  {
    title: 'Strategic Stewardship',
    body: 'Integrated financial roadmaps that align capital allocation with business purpose and family legacy goals.'
  },
  {
    title: 'Research-Led Insight',
    body: 'Forward-looking market intelligence guiding prudent investment and risk calibrated decisions.'
  },
  {
    title: 'Execution Excellence',
    body: 'Hands-on partnership through negotiations, documentation, compliance, and ongoing governance.'
  }
];

export default function ValuePillars() {
  return (
    <section>
      <p className="tag">Why Shree</p>
      <h2>Dedicated Partners in Your Financial Evolution</h2>
      <div className="grid grid-3">
        {pillars.map(({ title, body }) => (
          <div key={title} className="card" style={{ padding: '28px' }}>
            <h3>{title}</h3>
            <p>{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
