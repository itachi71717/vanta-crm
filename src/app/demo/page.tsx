export default function DemoPage() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#001a33', color: 'white', fontFamily: 'sans-serif', padding: '20px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '20px', borderBottom: '1px solid #333' }}>
          <h1 style={{ fontSize: '24px', margin: 0 }}>Vanta CRM</h1>
          <div style={{ display: 'flex', gap: '15px' }}>
            <span style={{ padding: '8px 16px', backgroundColor: '#0066cc', borderRadius: '4px' }}>Pro Account</span>
            <span>user@example.com</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '20px', marginTop: '20px' }}>
          {/* Sidebar */}
          <div style={{ backgroundColor: '#0a1428', padding: '15px', borderRadius: '8px' }}>
            <div style={{ marginBottom: '20px' }}>
              <div style={{ padding: '12px', backgroundColor: '#0066cc', borderRadius: '4px', marginBottom: '8px', cursor: 'pointer' }}>📊 Dashboard</div>
              <div style={{ padding: '12px', cursor: 'pointer', marginBottom: '8px' }}>💬 Inbox</div>
              <div style={{ padding: '12px', cursor: 'pointer', marginBottom: '8px' }}>👥 Contacts</div>
              <div style={{ padding: '12px', cursor: 'pointer', marginBottom: '8px' }}>📈 Pipelines</div>
              <div style={{ padding: '12px', cursor: 'pointer', marginBottom: '8px' }}>⚙️ Automations</div>
              <div style={{ padding: '12px', cursor: 'pointer' }}>⚙️ Settings</div>
            </div>
          </div>

          {/* Main Content */}
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '30px' }}>
              <div style={{ backgroundColor: '#0a1428', padding: '20px', borderRadius: '8px' }}>
                <div style={{ fontSize: '12px', color: '#888', marginBottom: '8px' }}>Total Contacts</div>
                <div style={{ fontSize: '28px', fontWeight: 'bold' }}>1,234</div>
              </div>
              <div style={{ backgroundColor: '#0a1428', padding: '20px', borderRadius: '8px' }}>
                <div style={{ fontSize: '12px', color: '#888', marginBottom: '8px' }}>Active Conversations</div>
                <div style={{ fontSize: '28px', fontWeight: 'bold' }}>47</div>
              </div>
              <div style={{ backgroundColor: '#0a1428', padding: '20px', borderRadius: '8px' }}>
                <div style={{ fontSize: '12px', color: '#888', marginBottom: '8px' }}>Messages Today</div>
                <div style={{ fontSize: '28px', fontWeight: 'bold' }}>892</div>
              </div>
              <div style={{ backgroundColor: '#0a1428', padding: '20px', borderRadius: '8px' }}>
                <div style={{ fontSize: '12px', color: '#888', marginBottom: '8px' }}>Response Rate</div>
                <div style={{ fontSize: '28px', fontWeight: 'bold' }}>94%</div>
              </div>
            </div>

            <div style={{ backgroundColor: '#0a1428', padding: '20px', borderRadius: '8px' }}>
              <h2 style={{ marginTop: 0 }}>Recent Messages</h2>
              <div style={{ display: 'grid', gap: '10px' }}>
                <div style={{ padding: '12px', backgroundColor: '#001a33', borderRadius: '4px', borderLeft: '3px solid #0066cc' }}>
                  <div style={{ fontWeight: 'bold' }}>Sarah Johnson</div>
                  <div style={{ fontSize: '14px', color: '#aaa' }}>Hi, I'd like to know more about your services...</div>
                  <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>2 hours ago</div>
                </div>
                <div style={{ padding: '12px', backgroundColor: '#001a33', borderRadius: '4px', borderLeft: '3px solid #0066cc' }}>
                  <div style={{ fontWeight: 'bold' }}>Michael Chen</div>
                  <div style={{ fontSize: '14px', color: '#aaa' }}>Thank you for your help yesterday!</div>
                  <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>5 hours ago</div>
                </div>
                <div style={{ padding: '12px', backgroundColor: '#001a33', borderRadius: '4px', borderLeft: '3px solid #0066cc' }}>
                  <div style={{ fontWeight: 'bold' }}>Emma Wilson</div>
                  <div style={{ fontSize: '14px', color: '#aaa' }}>Can you send me the latest pricing?</div>
                  <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>8 hours ago</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
