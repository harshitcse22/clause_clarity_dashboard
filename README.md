# Clause Clarity Dashboard

A comprehensive contract management dashboard built with React and modern web technologies for tracking, analyzing, and managing legal contracts with advanced risk assessment and compliance monitoring.

## 🚀 Project Overview

Clause Clarity Dashboard is a full-featured contract management system that provides:
- **Contract Lifecycle Management**: Track contracts from creation to expiration
- **Risk Assessment**: Automated risk scoring and compliance monitoring  
- **Analytics & Reporting**: Comprehensive dashboards with charts and insights
- **Document Management**: Secure contract storage and organization
- **Compliance Tracking**: Monitor renewal dates and regulatory requirements

## 🏗️ Project Structure

```
clause-clarity-dash/
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── ui/              # Custom UI components library
│   │   ├── layout/          # Layout components (Header, Sidebar, etc.)
│   │   ├── charts/          # Chart components for analytics
│   │   └── contracts/       # Contract-specific components
│   ├── pages/               # Main application pages
│   │   ├── Dashboard.jsx    # Main dashboard with overview
│   │   ├── Contracts.jsx    # Contract management page
│   │   ├── Reports.jsx      # Analytics and reporting
│   │   ├── Settings.jsx     # Application settings
│   │   └── Login.jsx        # Authentication page
│   ├── contexts/            # React contexts for state management
│   │   └── AuthContext.jsx  # Authentication context
│   ├── hooks/               # Custom React hooks
│   │   ├── use-toast.js     # Toast notification hook
│   │   └── use-mobile.jsx   # Mobile detection hook
│   ├── lib/                 # Utility functions
│   │   └── utils.js         # Common utilities and helpers
│   ├── App.jsx              # Main application component
│   └── main.jsx             # Application entry point
├── public/                  # Static assets
├── package.json             # Dependencies and scripts
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS configuration
└── eslint.config.js        # ESLint configuration
```

## 🛠️ Technology Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Language**: JavaScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (customized)
- **Charts**: Recharts
- **Icons**: Lucide React
- **State Management**: React Context API
- **Form Handling**: React Hook Form
- **Routing**: React Router DOM

## 📋 Features

### Dashboard
- Contract overview with key metrics
- Risk distribution charts
- Compliance score tracking
- Recent activity feed
- Quick action buttons

### Contract Management
- Contract listing with search and filters
- Detailed contract views
- Risk assessment indicators
- Status tracking (Active, Expired, Renewal Due)
- Document attachments

### Analytics & Reporting
- Contract trends over time
- Risk distribution analysis
- Compliance scoring
- Export capabilities
- Custom date ranges

### Settings
- User profile management
- Notification preferences
- System configurations
- Data export/import

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager


## 🎨 UI Components

The project uses a comprehensive set of custom UI components:

- **Layout**: Header, Sidebar, Navigation
- **Forms**: Input, Select, Checkbox, Radio, Textarea
- **Data Display**: Table, Card, Badge, Avatar
- **Feedback**: Alert, Toast, Dialog, Drawer
- **Navigation**: Breadcrumb, Pagination, Tabs
- **Charts**: Bar, Line, Pie, Area charts using Recharts

## 📊 Data Flow

1. **Authentication**: User login through AuthContext
2. **Dashboard**: Aggregated data display with real-time updates
3. **Contract Management**: CRUD operations with local state
4. **Analytics**: Data processing and chart generation
5. **Settings**: User preferences and configuration management

## 🔧 Configuration

### Tailwind CSS
Custom configuration with:
- Extended color palette for contract statuses
- Custom animations and transitions
- Responsive breakpoints
- Dark mode support

### Vite Configuration
- React plugin setup
- Path aliases (@/ for src/)
- Development server configuration
- Build optimizations

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy Options
- **Vercel**: Connect GitHub repository for automatic deployments
- **Netlify**: Drag and drop dist folder or connect repository
- **GitHub Pages**: Use gh-pages for static deployment
- **Custom Server**: Deploy dist folder to any web server

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit changes (`git commit -am 'Add new feature'`)
4. Push to branch (`git push origin feature/new-feature`)
5. Create Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check existing documentation
- Review component examples in the codebase

## 🎯 Development Approach

This project was built from scratch with a focus on:
- **Modern React Patterns**: Hooks, Context API, and functional components
- **Component-Driven Architecture**: Reusable and maintainable UI components
- **Performance Optimization**: Efficient rendering and state management
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Code Quality**: ESLint configuration and consistent coding standards