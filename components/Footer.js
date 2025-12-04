export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '24px', flexWrap: 'wrap' }}>
        <div>
          <strong>Shree Financial Services Advisory</strong>
          <p>SEBI Registered Independent Financial Advisor | ARN-192837</p>
        </div>
        <div>
          <p>Level 5, Gopal Das Bhawan, Connaught Place, New Delhi 110001</p>
          <p>Phone: +91 98111 23456 · Email: connect@shreeadvisory.com</p>
        </div>
      </div>
      <p style={{ marginTop: '24px' }}>© {year} Shree Advisory. All rights reserved.</p>
    </footer>
  );
}
