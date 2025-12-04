export default function Testimonial() {
  return (
    <section className="card" style={{ background: 'var(--color-primary)', color: '#fff' }}>
      <p className="tag" style={{ color: 'rgba(255,255,255,0.7)' }}>Client Voice</p>
      <h2 style={{ color: '#fff' }}>
        "Shree Advisory decoded our working capital stress, negotiated banking lines, and helped us implement
        dashboards that transformed cash visibility. We scaled revenue 2.5x without compromising margins."
      </h2>
      <p style={{ marginTop: '24px', color: 'rgba(255,255,255,0.75)' }}>
        — Radhika Nair, Co-founder, Meridian Exports Pvt. Ltd.
      </p>
    </section>
  );
}
