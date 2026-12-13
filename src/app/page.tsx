export default function RootPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#001a33', color: 'white', fontFamily: 'sans-serif' }}>
      <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>Vanta CRM</h1>
      <p style={{ fontSize: '18px', marginBottom: '40px' }}>Professional WhatsApp Business Platform</p>
      <div style={{ display: 'flex', gap: '20px' }}>
        <a href="/login" style={{ padding: '12px 24px', backgroundColor: '#0066cc', color: 'white', textDecoration: 'none', borderRadius: '6px' }}>
          Sign In
        </a>
        <a href="/signup" style={{ padding: '12px 24px', backgroundColor: '#0066cc', color: 'white', textDecoration: 'none', borderRadius: '6px' }}>
          Get Started
        </a>
      </div>
    </div>
  );
}
