import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [apiStatus, setApiStatus] = useState('Checking...')

  useEffect(() => {
    fetch('http://localhost:5000/api/health')
      .then((response) => {
        if (!response.ok) {
          throw new Error('API connection failed')
        }
        return response.json()
      })
      .then((data) => {
        setApiStatus(data.status === 'success' ? 'API Connected' : 'API Error')
      })
      .catch(() => {
        setApiStatus('API Disconnected')
      })
  }, [])

  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h1>🐾 Pet Paradise</h1>
      <p>A Little More Love for Every Paw.</p>

      <div>
        <strong>Backend Status: </strong>
        <span style={{ color: apiStatus === 'API Connected' ? 'green' : 'red' }}>
          {apiStatus}
        </span>
      </div>
    </div>
  )
}

export default App