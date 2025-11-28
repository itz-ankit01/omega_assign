import React from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import People from './pages/People'

function App() {
  return (
    <div className="flex h-screen bg-white overflow-hidden" style={{ padding: '16px', gap: '16px' }}>
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0" style={{ gap: '16px' }}>
        {/* Header - Separate rounded div */}
        <div
          style={{
            borderRadius: '20px',
            backgroundColor: '#FFFFFF',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
            overflow: 'hidden'
          }}
        >
          <Header />
        </div>
        
        {/* Dashboard - Separate rounded div */}
        <main 
          className="flex-1"
          style={{
            borderRadius: '20px',
            backgroundColor: '#FFFFFF',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
            overflow: 'hidden',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          <People />
        </main>
      </div>
    </div>
  )
}

export default App

