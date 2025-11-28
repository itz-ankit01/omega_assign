# Omega Assignment - Team Management Application

A modern, responsive team management application built with React, Tailwind CSS, and Vite.

## Features

- **Sidebar Navigation**: Collapsible sidebar with menu items (Home, My Info, People, Timesheet, Payroll, Clients, Project)
- **Header**: Displays current time, notifications, and user profile
- **People Directory**: 
  - Search functionality by employee name or number
  - Grid view of employee cards
  - Pagination controls
  - Employee status indicators
  - Action buttons (Download, Filter, Add New, View Toggles)

## Tech Stack

- **React 18**: UI library
- **Tailwind CSS**: Utility-first CSS framework
- **Vite**: Build tool and dev server
- **JavaScript**: Programming language

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
omega_assignment/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   ├── Header.jsx
│   │   └── EmployeeCard.jsx
│   ├── pages/
│   │   └── People.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Code Quality

- Clean component structure
- Reusable components
- Proper state management
- Responsive design
- Accessible UI elements
- Consistent code formatting

