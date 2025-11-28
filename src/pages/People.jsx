import React, { useState } from 'react'
import EmployeeCard from '../components/EmployeeCard'

const People = () => {
  const [selectedEmployee, setSelectedEmployee] = useState('Ethan Lee')
  const [searchQuery, setSearchQuery] = useState('')

  // Hardcoded 12 employees with exact profile data and images
  const employees = [
    { 
      id: 1, 
      name: 'Ethan Lee', 
      role: 'IT Specialist', 
      status: 'active', 
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' 
    },
    { 
      id: 2, 
      name: 'Emily Baker', 
      role: 'Marketing Manager', 
      status: 'inactive', 
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' 
    },
    { 
      id: 3, 
      name: 'Micheal Shaun', 
      role: 'Sales Director', 
      status: 'active', 
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' 
    },
    { 
      id: 4, 
      name: 'Liam Carter', 
      role: 'Product Designer', 
      status: 'active', 
      image: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' 
    },
    { 
      id: 5, 
      name: 'Grace Kim', 
      role: 'Customer Lead', 
      status: 'inactive', 
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' 
    },
    { 
      id: 6, 
      name: 'Noah Williams', 
      role: 'Finance Head', 
      status: 'active', 
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' 
    },
    { 
      id: 7, 
      name: 'Isabella Rossi', 
      role: 'Operations Manager', 
      status: 'inactive', 
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' 
    },
    { 
      id: 8, 
      name: 'Ava Thompson', 
      role: 'HR Executive', 
      status: 'active', 
      image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' 
    },
    { 
      id: 9, 
      name: 'James Wilson', 
      role: 'Developer', 
      status: 'active', 
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' 
    },
    { 
      id: 10, 
      name: 'Sophia Davis', 
      role: 'Analyst', 
      status: 'active', 
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' 
    },
    { 
      id: 11, 
      name: 'Lucas Brown', 
      role: 'Manager', 
      status: 'inactive', 
      image: 'https://images.unsplash.com/photo-1504257432389-52343af06ae3?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' 
    },
    { 
      id: 12, 
      name: 'Mia Clark', 
      role: 'Designer', 
      status: 'active', 
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' 
    },
  ]
  
  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.id.toString().includes(searchQuery)
  )

  return (
    <div className="bg-white relative flex flex-col" style={{ height: '100%', overflow: 'hidden' }}>
      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto" style={{ padding: '24px', paddingBottom: '100px' }}>
        {/* Search Bar and Action Buttons */}
        <div className="mb-6 flex items-center justify-between flex-wrap" style={{ gap: '16px', marginBottom: '24px' }}>
        <div className="relative" style={{ maxWidth: '600px', width: '100%' }}>
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 z-10">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Search by Employee Name or Number"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700 placeholder-gray-400"
            style={{
              borderRadius: '12px',
              border: '1px solid #D1D5DB',
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
            }}
          />
        </div>

        <div className="flex items-center" style={{ gap: '8px' }}>
          {/* Download Icon */}
          <button className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </button>

          {/* Filter Icon */}
          <button className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
          </button>

          {/* Add New Button */}
          <button className="bg-black text-white p-2 rounded-lg hover:bg-gray-800 transition-colors w-9 h-9 flex items-center justify-center">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>

          {/* Grid View Button (Active) */}
          <button className="bg-black text-white p-2 rounded-lg hover:bg-gray-800 transition-colors relative w-9 h-9 flex items-center justify-center">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            <span className="absolute -bottom-0.5 -right-0.5 bg-white text-black text-[10px] font-bold rounded px-0.5 min-w-[14px] h-3.5 flex items-center justify-center leading-none">
              {filteredEmployees.length}
            </span>
          </button>

          {/* List View Button */}
          <button className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Hierarchy View Button */}
          <button className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </button>
        </div>
      </div>

        {/* Employee Grid - Exactly 4 columns, 12 employees total */}
        <div className="grid grid-cols-4 mb-6" style={{ gap: '20px' }}>
          {filteredEmployees.map((employee) => (
            <EmployeeCard
              key={employee.id}
              employee={employee}
              isSelected={selectedEmployee === employee.name}
              onClick={() => setSelectedEmployee(employee.name)}
            />
          ))}
        </div>
      </div>

      {/* Pagination - Fixed Footer */}
      <div 
        className="flex items-center justify-between border-t border-gray-200 bg-white"
        style={{ 
          paddingTop: '16px',
          paddingBottom: '16px',
          paddingLeft: '24px',
          paddingRight: '24px',
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 10,
          boxShadow: '0 -2px 4px rgba(0, 0, 0, 0.05)'
        }}
      >
        <div className="flex items-center" style={{ gap: '8px' }}>
          <span className="text-gray-600 text-sm">Rows per page:</span>
          <select
            defaultValue={100}
            className="border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value={100}>100</option>
          </select>
        </div>

        <div className="flex items-center" style={{ gap: '8px' }}>
          <span className="text-gray-600 text-sm">
            1-{filteredEmployees.length} of {filteredEmployees.length}
          </span>
          <div className="flex items-center" style={{ gap: '4px' }}>
            <button
              disabled
              className="p-2 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              disabled
              className="p-2 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default People

