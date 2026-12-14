'use client'

import { useState } from 'react'

export default function DemoPage() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [showContactForm, setShowContactForm] = useState(false)
  const [contacts, setContacts] = useState([
    { id: 1, name: 'Sarah Johnson', phone: '+1-555-0101', status: 'Active', messages: 23 },
    { id: 2, name: 'Michael Chen', phone: '+1-555-0102', status: 'Active', messages: 45 },
    { id: 3, name: 'Emma Wilson', phone: '+1-555-0103', status: 'Inactive', messages: 12 },
  ])
  const [inbox, setInbox] = useState([
    { id: 1, from: 'Sarah Johnson', message: 'Hi, interested in your services', time: '2 hours ago', read: false },
    { id: 2, from: 'Michael Chen', message: 'Can you send pricing info?', time: '5 hours ago', read: true },
    { id: 3, from: 'Emma Wilson', message: 'Thank you for your help!', time: '8 hours ago', read: true },
  ])
  const [pipelines] = useState([
    { name: 'Leads', count: 23, revenue: '$45,000' },
    { name: 'Qualified', count: 12, revenue: '$125,000' },
    { name: 'Negotiation', count: 8, revenue: '$220,000' },
    { name: 'Closed', count: 45, revenue: '$1,250,000' },
  ])

  const stats = [
    { label: 'Total Contacts', value: '1,234', icon: '👥' },
    { label: 'Active Chats', value: '47', icon: '💬' },
    { label: 'Messages Today', value: '892', icon: '📨' },
    { label: 'Response Rate', value: '94%', icon: '📈' },
  ]

  const addContact = (e: any) => {
    e.preventDefault()
    const name = (e.target as any).name.value
    const phone = (e.target as any).phone.value
    setContacts([...contacts, { id: contacts.length + 1, name, phone, status: 'Active', messages: 0 }])
    setShowContactForm(false)
  }

  const toggleMessage = (id: number) => {
    setInbox(inbox.map(msg => msg.id === id ? { ...msg, read: !msg.read } : msg))
  }

  const styles = {
    container: { minHeight: '100vh', backgroundColor: '#001a33', color: 'white', fontFamily: 'sans-serif', padding: '0' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 40px', borderBottom: '1px solid #333', backgroundColor: '#0a1428' },
    sidebar: { display: 'grid', gridTemplateColumns: '250px 1fr', gap: '0', minHeight: 'calc(100vh - 70px)' },
    nav: { backgroundColor: '#0a1428', padding: '20px', display: 'flex', flexDirection: 'column' as const, gap: '8px' },
    navItem: (active: boolean) => ({ padding: '12px 16px', backgroundColor: active ? '#0066cc' : 'transparent', borderRadius: '4px', cursor: 'pointer', transition: 'all 0.2s' }),
    content: { padding: '30px', overflowY: 'auto' as const, maxHeight: 'calc(100vh - 70px)' },
    statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '30px' },
    statCard: { backgroundColor: '#0a1428', padding: '20px', borderRadius: '8px', border: '1px solid #333' },
    tableContainer: { backgroundColor: '#0a1428', borderRadius: '8px', border: '1px solid #333', overflow: 'hidden' },
    table: { width: '100%', borderCollapse: 'collapse' as const },
    th: { padding: '15px', textAlign: 'left' as const, backgroundColor: '#001a33', borderBottom: '1px solid #333', fontWeight: 'bold' },
    td: { padding: '15px', borderBottom: '1px solid #333' },
    button: { padding: '10px 20px', backgroundColor: '#0066cc', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '14px' },
    button2: { padding: '8px 16px', backgroundColor: '#0066cc', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' },
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={{ margin: 0, fontSize: '28px' }}>Vanta CRM</h1>
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <span>Pro Account</span>
          <span>user@example.com</span>
        </div>
      </div>

      <div style={styles.sidebar}>
        <div style={styles.nav}>
          <div style={styles.navItem(activeTab === 'dashboard')} onClick={() => setActiveTab('dashboard')}>📊 Dashboard</div>
          <div style={styles.navItem(activeTab === 'inbox')} onClick={() => setActiveTab('inbox')}>💬 Inbox ({inbox.filter(m => !m.read).length})</div>
          <div style={styles.navItem(activeTab === 'contacts')} onClick={() => setActiveTab('contacts')}>👥 Contacts ({contacts.length})</div>
          <div style={styles.navItem(activeTab === 'pipelines')} onClick={() => setActiveTab('pipelines')}>📈 Pipelines</div>
          <div style={styles.navItem(activeTab === 'automations')} onClick={() => setActiveTab('automations')}>⚙️ Automations</div>
          <div style={styles.navItem(activeTab === 'settings')} onClick={() => setActiveTab('settings')}>🔧 Settings</div>
        </div>

        <div style={styles.content}>
          {activeTab === 'dashboard' && (
            <>
              <h2>Dashboard</h2>
              <div style={styles.statsGrid}>
                {stats.map((stat, i) => (
                  <div key={i} style={styles.statCard}>
                    <div style={{ fontSize: '24px', marginBottom: '8px' }}>{stat.icon}</div>
                    <div style={{ fontSize: '12px', color: '#888', marginBottom: '8px' }}>{stat.label}</div>
                    <div style={{ fontSize: '28px', fontWeight: 'bold' }}>{stat.value}</div>
                  </div>
                ))}
              </div>

              <h3>Recent Activity</h3>
              <div style={styles.tableContainer}>
                <table style={styles.table}>
                  <tbody>
                    {inbox.slice(0, 5).map(msg => (
                      <tr key={msg.id} style={{ backgroundColor: msg.read ? 'transparent' : '#1a3a52' }}>
                        <td style={styles.td}>{msg.from}</td>
                        <td style={styles.td}>{msg.message}</td>
                        <td style={styles.td}>{msg.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {activeTab === 'inbox' && (
            <>
              <h2>Inbox</h2>
              <div style={styles.tableContainer}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>From</th>
                      <th style={styles.th}>Message</th>
                      <th style={styles.th}>Time</th>
                      <th style={styles.th}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inbox.map(msg => (
                      <tr key={msg.id} style={{ backgroundColor: msg.read ? 'transparent' : '#1a3a52' }}>
                        <td style={styles.td}>{msg.from}</td>
                        <td style={styles.td}>{msg.message}</td>
                        <td style={styles.td}>{msg.time}</td>
                        <td style={styles.td}>
                          <button style={styles.button2} onClick={() => toggleMessage(msg.id)}>
                            {msg.read ? 'Mark Unread' : 'Mark Read'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {activeTab === 'contacts' && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2 style={{ margin: 0 }}>Contacts</h2>
                <button style={styles.button} onClick={() => setShowContactForm(!showContactForm)}>
                  {showContactForm ? 'Cancel' : '+ Add Contact'}
                </button>
              </div>

              {showContactForm && (
                <form onSubmit={addContact} style={{ backgroundColor: '#0a1428', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
                  <input name="name" placeholder="Name" required style={{ padding: '8px', marginRight: '10px', borderRadius: '4px', border: 'none' }} />
                  <input name="phone" placeholder="Phone" required style={{ padding: '8px', marginRight: '10px', borderRadius: '4px', border: 'none' }} />
                  <button type="submit" style={styles.button}>Add</button>
                </form>
              )}

              <div style={styles.tableContainer}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>Name</th>
                      <th style={styles.th}>Phone</th>
                      <th style={styles.th}>Status</th>
                      <th style={styles.th}>Messages</th>
                    </tr>
                  </thead>
                  <tbody>
                    {contacts.map(contact => (
                      <tr key={contact.id}>
                        <td style={styles.td}>{contact.name}</td>
                        <td style={styles.td}>{contact.phone}</td>
                        <td style={styles.td}><span style={{ padding: '4px 8px', backgroundColor: contact.status === 'Active' ? '#0066cc' : '#333', borderRadius: '4px', fontSize: '12px' }}>{contact.status}</span></td>
                        <td style={styles.td}>{contact.messages}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {activeTab === 'pipelines' && (
            <>
              <h2>Sales Pipelines</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
                {pipelines.map((pipeline, i) => (
                  <div key={i} style={{ backgroundColor: '#0a1428', padding: '20px', borderRadius: '8px', border: '1px solid #333' }}>
                    <h3 style={{ margin: '0 0 10px 0' }}>{pipeline.name}</h3>
                    <div style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '8px' }}>{pipeline.count} Deals</div>
                    <div style={{ color: '#0066cc', fontSize: '14px' }}>{pipeline.revenue}</div>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === 'automations' && (
            <>
              <h2>Automations</h2>
              <div style={{ backgroundColor: '#0a1428', padding: '20px', borderRadius: '8px', border: '1px solid #333' }}>
                <h3>Auto-Reply to New Messages</h3>
                <p>Send automatic response within 5 seconds</p>
                <label style={{ marginRight: '10px' }}>
                  <input type="checkbox" defaultChecked /> Enable
                </label>
                <button style={styles.button}>Configure</button>
              </div>
              <div style={{ backgroundColor: '#0a1428', padding: '20px', borderRadius: '8px', border: '1px solid #333', marginTop: '15px' }}>
                <h3>Lead Qualification</h3>
                <p>Automatically tag and score leads</p>
                <label style={{ marginRight: '10px' }}>
                  <input type="checkbox" defaultChecked /> Enable
                </label>
                <button style={styles.button}>Configure</button>
              </div>
            </>
          )}

          {activeTab === 'settings' && (
            <>
              <h2>Settings</h2>
              <div style={{ backgroundColor: '#0a1428', padding: '20px', borderRadius: '8px', border: '1px solid #333' }}>
                <h3>Account Settings</h3>
                <div style={{ marginBottom: '15px' }}>
                  <label>Business Name: <input style={{ padding: '8px', borderRadius: '4px', border: 'none', marginLeft: '10px' }} defaultValue="Your Business" /></label>
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <label>WhatsApp Business Account: <input style={{ padding: '8px', borderRadius: '4px', border: 'none', marginLeft: '10px' }} defaultValue="Connected" /></label>
                </div>
                <button style={styles.button}>Save Settings</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
