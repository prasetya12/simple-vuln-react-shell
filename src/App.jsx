import React, { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>🚀 Simple React Page</h1>
          <p style={styles.subtitle}>A minimal React application</p>
        </div>

        <div style={styles.content}>
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>Welcome!</h2>
            <p style={styles.text}>
              This is a simple React page built with Vite. Click the button below to interact with the counter.
            </p>
          </div>

          <div style={styles.counterSection}>
            <div style={styles.counterDisplay}>
              <span style={styles.counterLabel}>Counter:</span>
              <span style={styles.counterValue}>{count}</span>
            </div>
            
            <div style={styles.buttonGroup}>
              <button 
                onClick={() => setCount(count + 1)} 
                style={styles.button}
              >
                Increment +
              </button>
              <button 
                onClick={() => setCount(count - 1)} 
                style={{...styles.button, backgroundColor: '#ef4444'}}
              >
                Decrement -
              </button>
              <button 
                onClick={() => setCount(0)} 
                style={{...styles.button, backgroundColor: '#6b7280'}}
              >
                Reset
              </button>
            </div>
          </div>

          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Features:</h3>
            <ul style={styles.list}>
              <li>⚡ Fast development with Vite</li>
              <li>⚛️ React 19 with modern hooks</li>
              <li>🎨 Clean and responsive design</li>
              <li>🔄 State management with useState</li>
            </ul>
          </div>
        </div>

        <div style={styles.footer}>
          <p style={styles.footerText}>Built with React & Vite</p>
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px'
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '16px',
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    padding: '40px',
    maxWidth: '700px',
    width: '100%'
  },
  header: {
    marginBottom: '30px',
    textAlign: 'center',
    borderBottom: '2px solid #e5e7eb',
    paddingBottom: '20px'
  },
  title: {
    fontSize: '36px',
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: '10px',
    margin: '0 0 10px 0'
  },
  subtitle: {
    fontSize: '18px',
    color: '#6b7280',
    margin: 0
  },
  content: {
    marginBottom: '30px'
  },
  section: {
    marginBottom: '30px'
  },
  sectionTitle: {
    fontSize: '24px',
    fontWeight: '600',
    color: '#374151',
    marginBottom: '15px',
    marginTop: 0
  },
  text: {
    fontSize: '16px',
    color: '#4b5563',
    lineHeight: '1.6',
    margin: 0
  },
  counterSection: {
    backgroundColor: '#f9fafb',
    padding: '30px',
    borderRadius: '12px',
    marginBottom: '30px',
    textAlign: 'center'
  },
  counterDisplay: {
    marginBottom: '20px'
  },
  counterLabel: {
    fontSize: '18px',
    color: '#6b7280',
    marginRight: '10px'
  },
  counterValue: {
    fontSize: '48px',
    fontWeight: 'bold',
    color: '#3b82f6',
    fontFamily: 'monospace'
  },
  buttonGroup: {
    display: 'flex',
    gap: '10px',
    justifyContent: 'center',
    flexWrap: 'wrap'
  },
  button: {
    backgroundColor: '#3b82f6',
    color: 'white',
    padding: '12px 24px',
    borderRadius: '8px',
    border: 'none',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'transform 0.1s, box-shadow 0.2s',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  },
  list: {
    listStyle: 'none',
    padding: 0,
    margin: 0
  },
  footer: {
    textAlign: 'center',
    paddingTop: '20px',
    borderTop: '2px solid #e5e7eb'
  },
  footerText: {
    fontSize: '14px',
    color: '#9ca3af',
    margin: 0
  }
}

export default App