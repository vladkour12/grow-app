# 🌱 Galway Sun Sprouts - Microgreens Business Management App

A comprehensive mobile-first web application designed specifically for managing microgreens growing operations, built with Next.js, TypeScript, and Tailwind CSS.

## 🏢 Business Overview

**Galway Sun Sprouts** is a specialty microgreens business based in Galway, Ireland, founded by Vladislavs Jakovlevs and Jose Ventura. The business focuses on producing high-quality, locally grown microgreens for restaurants, cafés, and local markets.

### Key Business Details
- **Location**: 60 Ros Ard, Galway
- **Facility**: Dedicated shed with controlled environment
- **Crops**: Broccoli, Arugula, Sunflower, Basil, Radish, Amaranth, Sorrel, Mung Bean
- **Target Market**: Local restaurants and cafés
- **Pricing**: €5.50-6.00 per 100g (competitive market pricing)

## ✨ Features

### 📊 Dashboard
- **Daily Overview**: Active crops count, pending tasks, and business metrics
- **Room Conditions**: Real-time monitoring of temperature, humidity, and light levels
- **Quick Actions**: Fast access to common operations
- **Recent Activity**: Latest crop updates and harvest information

### 🌿 Crop Management
- **Crop Tracking**: Monitor growth progress, days to harvest, and expected yields
- **Tray Management**: Organize crops by location and growing stage
- **Harvest Planning**: Automated calculations for optimal harvest timing
- **Growing Tips**: Built-in guidance for optimal microgreens cultivation

### 🤖 AI Assistant
- **Growing Advice**: Expert guidance on microgreens cultivation
- **Problem Solving**: Troubleshooting common growing issues
- **Business Insights**: Pricing strategies and market advice
- **Quick Questions**: Pre-built queries for common concerns

### ⚙️ Equipment Management
- **Status Tracking**: Monitor equipment health and maintenance needs
- **Inventory Management**: Track supplies and equipment quantities
- **Maintenance Scheduling**: Automated reminders for equipment upkeep
- **Quick Actions**: Fast status updates and maintenance scheduling

### 📱 Mobile-First Design
- **Responsive Layout**: Optimized for mobile devices and tablets
- **Touch-Friendly**: Large buttons and intuitive navigation
- **Offline Capable**: Local storage for data persistence
- **PWA Ready**: Progressive Web App capabilities

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd galway-sun-sprouts
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
npm run build
npm start
```

## 🏗️ Architecture

### Tech Stack
- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS with custom design system
- **State Management**: Zustand with persistence
- **Icons**: Lucide React
- **Forms**: React Hook Form with Zod validation
- **Animations**: Framer Motion

### Project Structure
```
grow-app/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Main page
│   └── globals.css        # Global styles
├── components/             # React components
│   ├── common/            # Shared components
│   ├── dashboard/         # Dashboard components
│   ├── crops/             # Crop management
│   ├── assistant/         # AI assistant
│   ├── equipment/         # Equipment management
│   └── navigation/        # Navigation components
├── store/                 # State management
│   └── useStore.ts        # Zustand store
├── types/                 # TypeScript type definitions
│   └── index.ts           # Core types
├── lib/                   # Utility functions
│   └── utils.ts           # Helper functions
└── public/                # Static assets
```

### State Management
The app uses Zustand for state management with the following key stores:
- **Crops & Trays**: Growing operations data
- **Tasks**: Daily operations and maintenance
- **Equipment**: Inventory and maintenance tracking
- **Business Data**: Orders, customers, and financial metrics
- **UI State**: Current view and navigation state

## 🎨 Design System

### Color Palette
- **Primary Green**: #166534 (Brand green)
- **Gold Accent**: #fbbf24 (Brand accent)
- **Status Colors**: Green (success), Yellow (warning), Red (error)
- **Neutral**: Gray scale for text and backgrounds

### Typography
- **Font Family**: Inter (Google Fonts)
- **Hierarchy**: Clear heading levels with consistent spacing
- **Readability**: Optimized for mobile screens

### Components
- **Cards**: Consistent content containers with shadows
- **Buttons**: Primary, secondary, and outline variants
- **Forms**: Clean input fields with focus states
- **Navigation**: Bottom navigation for mobile-first design

## 📊 Business Logic

### Crop Management
- **Growing Cycles**: 7-14 days depending on variety
- **Harvest Timing**: Based on visual indicators and growth stage
- **Yield Calculations**: Expected output per tray
- **Quality Control**: Environmental monitoring and best practices

### Financial Tracking
- **Cost Analysis**: Per-tray production costs (~€2.00-2.50)
- **Revenue Tracking**: Sales by crop type and customer
- **Profit Margins**: Target 60-65% gross margin
- **Growth Projections**: Scalability planning

### Compliance & Safety
- **FSAI Registration**: Food safety compliance
- **HACCP System**: Hazard analysis and control
- **Water Testing**: Annual testing via Galway City Council
- **Labeling Requirements**: Business name, harvest date, storage instructions

## 🔮 Future Enhancements

### Phase 2 Features
- **Order Management**: Customer order tracking and fulfillment
- **Inventory System**: Seed and supply management
- **Financial Dashboard**: Revenue analytics and cost tracking
- **Customer Portal**: Restaurant ordering interface

### Phase 3 Features
- **IoT Integration**: Real-time sensor data and automation
- **Predictive Analytics**: AI-powered yield predictions
- **Market Integration**: Direct sales and delivery tracking
- **Sustainability Metrics**: Carbon footprint and resource usage

### Technical Improvements
- **Real-time Updates**: WebSocket integration for live data
- **Offline Support**: Service worker for offline functionality
- **Push Notifications**: Harvest reminders and task alerts
- **Data Export**: CSV/PDF reports for business analysis

## 🤝 Contributing

This project is specifically designed for Galway Sun Sprouts business operations. For contributions or modifications:

1. Follow the existing code style and architecture
2. Ensure mobile-first responsive design
3. Maintain TypeScript type safety
4. Add appropriate tests for new features
5. Update documentation for any changes

## 📄 License

This project is proprietary software developed for Galway Sun Sprouts. All rights reserved.

## 📞 Support

For technical support or business inquiries:
- **Business**: Contact Vladislavs Jakovlevs or Jose Ventura
- **Technical**: Development team

---

**Built with ❤️ for sustainable, local microgreens production in Galway, Ireland**
