import React, { useState } from 'react'

const EmployeeCard = ({ employee, isSelected = false, onClick }) => {
  const [imageError, setImageError] = useState(false)
  const statusColors = {
    active: '#10B981', // green-500
    inactive: '#9CA3AF', // gray-400
  }

  // Generate initials from name
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  // Fallback gradient colors
  const getGradientColors = (id) => {
    const gradients = [
      ['#FBCFE8', '#FDE2E4', '#FED7AA'],
      ['#FDE68A', '#FED7AA', '#FCD34D'],
      ['#BFDBFE', '#C7D2FE', '#93C5FD'],
      ['#E9D5FF', '#FCE7F3', '#C4B5FD'],
      ['#E5E7EB', '#D1D5DB', '#9CA3AF'],
      ['#A7F3D0', '#BFDBFE', '#67E8F9'],
      ['#FDE2E4', '#FCE7F3', '#FDA4AF'],
      ['#DDD6FE', '#E9D5FF', '#A78BFA'],
      ['#99F6E4', '#A7F3D0', '#5EEAD4'],
      ['#C7D2FE', '#BFDBFE', '#818CF8'],
      ['#FCE7F3', '#FDE2E4', '#F9A8D4'],
      ['#BFDBFE', '#A7F3D0', '#7DD3FC'],
    ]
    return gradients[(id - 1) % gradients.length]
  }

  return (
    <div
      onClick={onClick}
      className={`bg-white cursor-pointer transition-all hover:shadow-md ${
        isSelected ? 'ring-2 ring-pink-ring' : 'border border-gray-200'
      }`}
      style={{ 
        minHeight: '200px',
        maxHeight: '200px',
        padding: '20px',
        borderRadius: '12px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <div className="relative mb-4" style={{ marginBottom: '16px' }}>
        <div 
          className="rounded-full flex items-center justify-center font-semibold overflow-hidden"
          style={{
            width: '80px',
            height: '80px',
            fontSize: '20px',
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
            background: imageError 
              ? `linear-gradient(135deg, ${getGradientColors(employee.id)[0]} 0%, ${getGradientColors(employee.id)[1]} 50%, ${getGradientColors(employee.id)[2]} 100%)`
              : 'transparent',
            color: employee.status === 'inactive' ? '#6B7280' : '#FFFFFF',
            textShadow: employee.status === 'inactive' ? 'none' : '0 1px 2px rgba(0, 0, 0, 0.2)',
            position: 'relative'
          }}
        >
          {employee.image && !imageError ? (
            <img
              src={employee.image}
              alt={employee.name}
              onError={() => setImageError(true)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                borderRadius: '50%'
              }}
            />
          ) : (
            <span>{getInitials(employee.name)}</span>
          )}
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: '0',
            right: '0',
            width: '14px',
            height: '14px',
            borderRadius: '50%',
            backgroundColor: statusColors[employee.status] || statusColors.inactive,
            border: '2px solid white',
            boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.1)',
            zIndex: 10
          }}
        ></div>
      </div>
      <h3 
        className="font-semibold text-gray-800 text-center leading-tight"
        style={{
          fontSize: '16px',
          marginBottom: '4px',
          color: '#1F2937',
          fontWeight: '600'
        }}
      >
        {employee.name}
      </h3>
      <p 
        className="text-gray-500 text-center leading-tight"
        style={{
          fontSize: '14px',
          color: '#6B7280',
          margin: 0
        }}
      >
        {employee.role}
      </p>
    </div>
  )
}

export default EmployeeCard

