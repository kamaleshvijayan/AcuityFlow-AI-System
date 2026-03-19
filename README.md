# AcuityFlow AI – Smart Hospital Queue & Bed Allocation System

A comprehensive full-stack hospital management system that streamlines patient queue management, predicts waiting times, and optimizes bed allocation using intelligent prioritization algorithms.

## 🏥 Overview

AcuityFlow AI is designed to help hospitals manage patient flow efficiently by:
- **Smart Priority Queuing**: Automatically prioritizes patients based on severity (Emergency > Moderate > Normal)
- **Predictive Wait Times**: Calculates estimated wait times based on queue length and doctor availability
- **Intelligent Bed Allocation**: Tracks ICU and General ward bed occupancy in real-time
- **Real-time Updates**: Simulated live updates across all dashboards and views
- **Comprehensive Analytics**: Admin dashboard with charts and key performance indicators

## ✨ Features

### Core Functionality
- **Patient Registration**: Register patients with name, age, symptoms, and severity assessment
- **Smart Queue System**: Priority-based queue with Emergency (Red), Moderate (Yellow), and Normal (Green) levels
- **Waiting Time Prediction**: AI-powered estimation based on current queue and doctor capacity
- **Bed Management**: Real-time tracking of 15 hospital beds (5 ICU + 10 General)
- **Live Queue Display**: Color-coded patient queue with status tracking
- **Admin Dashboard**: Comprehensive analytics with interactive charts

### Pages
1. **Home** - Project overview and quick access to all features
2. **Patient Registration** - Form to add new patients to the queue
3. **Queue Display** - Live patient queue with real-time updates
4. **Bed Management** - Visual bed allocation interface
5. **Admin Dashboard** - Analytics, charts, and system statistics

## 🛠️ Technology Stack

### Frontend
- **React 18.3.1** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling
- **React Router v7** - Navigation and routing
- **Recharts** - Data visualization and charts
- **Radix UI / Shadcn/ui** - Accessible component library
- **Lucide React** - Icon library
- **Sonner** - Toast notifications

### Data Management
- **LocalStorage** - Client-side data persistence
- **Custom Event System** - Simulated real-time updates across components

## 📁 Project Structure

```
src/app/
├── App.tsx                          # Main app entry with routing
├── routes.ts                        # React Router configuration
├── components/
│   ├── Layout.tsx                   # Shared layout with navigation
│   └── ui/                          # Reusable UI components
├── pages/
│   ├── Home.tsx                     # Landing page
│   ├── PatientRegistration.tsx     # Patient intake form
│   ├── QueueDisplay.tsx            # Live queue monitoring
│   ├── BedManagement.tsx           # Bed allocation interface
│   ├── AdminDashboard.tsx          # Analytics dashboard
│   └── NotFound.tsx                # 404 page
├── lib/
│   ├── types.ts                     # TypeScript interfaces
│   └── data.ts                      # Data management & mock data
└── styles/
    ├── index.css                    # Global styles
    ├── tailwind.css                 # Tailwind imports
    └── theme.css                    # Design tokens
```

## 🚀 Getting Started

### Installation

This project is ready to run in the Figma Make environment. All dependencies are already installed.

### Running the Application

The application runs automatically in the Figma Make preview. Simply interact with the interface:

1. **Home Page** - Start here to understand the system
2. **Register a Patient** - Add new patients to the queue
3. **View Queue** - Monitor patient wait times and priorities
4. **Manage Beds** - Allocate beds to patients
5. **Admin Dashboard** - View system analytics

### Sample Data

The system comes pre-loaded with:
- **5 sample patients** in various severity levels
- **15 hospital beds** (5 ICU, 10 General) with some occupied
- **4 doctors** with different specialties and availability

### Resetting Data

To reset all data to the default sample:
1. Navigate to the **Admin Dashboard**
2. Click **"Reset to Sample Data"** button
3. Confirm the action

## 📊 Key Algorithms

### Priority Queue System
```typescript
Emergency (Red) - Priority Level 0
  ↓
Moderate (Yellow) - Priority Level 1
  ↓
Normal (Green) - Priority Level 2
```

### Wait Time Calculation
```
Estimated Wait = (High Priority Count × Avg Consultation Time) / Available Doctors

Where:
- Avg Consultation Time = 20 minutes
- Available Doctors = Doctors below max capacity
- High Priority Count = Patients with higher severity ahead in queue
```

### Bed Occupancy
```
Occupancy Rate = (Occupied Beds / Total Beds) × 100%

Tracked separately for:
- ICU Beds (5 total)
- General Beds (10 total)
```

## 🎨 Color Coding

### Severity Levels
- 🔴 **Red** - Emergency (Critical, life-threatening)
- 🟡 **Yellow** - Moderate (Urgent but stable)
- 🟢 **Green** - Normal (Routine care)

### Patient Status
- 🔵 **Blue** - Waiting
- 🟣 **Purple** - In Progress
- 🟢 **Green** - Completed

## 💡 Usage Guide

### Registering a Patient
1. Navigate to **Register Patient** page
2. Fill in patient information:
   - Full name
   - Age (0-150)
   - Symptoms description
   - Severity level (Emergency/Moderate/Normal)
3. Click **Register Patient**
4. Patient is automatically added to queue with calculated wait time

### Managing Queue
1. Go to **Queue Display** page
2. View all waiting patients sorted by priority
3. Filter by severity level using dropdown
4. Update patient status (Waiting → In Progress → Completed)
5. Remove patients from queue using trash icon
6. Auto-refresh updates queue every 5 seconds

### Allocating Beds
1. Visit **Bed Management** page
2. View bed status by category (All/ICU/General)
3. Click on **available** (green) bed
4. Select patient from queue
5. Click **Allocate Bed**
6. To release: Click **Release Bed** on occupied bed card

### Monitoring Dashboard
1. Access **Admin Dashboard**
2. View real-time statistics:
   - Total patients and queue status
   - Bed occupancy rates
   - Average wait times
   - Doctor utilization
3. Analyze charts:
   - Queue by Priority (Pie Chart)
   - Bed Occupancy (Bar Chart)
   - Doctor Utilization (Horizontal Bar)
   - Queue Trend (Line Chart - simulated)

## 🔄 Real-time Updates

The system uses a custom event subscription system to simulate real-time updates:

- **Queue changes** propagate to all views
- **Bed allocations** update instantly across pages
- **Auto-refresh** available on Queue Display (5s intervals)
- **Dashboard** auto-refreshes every 10 seconds

## 📱 Responsive Design

The application is fully responsive and works on:
- ✅ Desktop (1920px+)
- ✅ Laptop (1280px - 1920px)
- ✅ Tablet (768px - 1280px)
- ✅ Mobile (320px - 768px)

## ⚠️ Important Notes

### Educational Purpose Only
This is a **demonstration application** and should NOT be used for:
- ❌ Real medical data or patient records
- ❌ Production healthcare environments
- ❌ HIPAA-compliant systems
- ❌ Collecting personally identifiable information (PII)

### Data Storage
- All data is stored in browser **localStorage**
- Data persists across page refreshes
- Clearing browser data will reset the application
- No backend server or database is used

### Limitations
- **No user authentication** - Anyone can access all features
- **No data validation** beyond basic form checks
- **No encryption** - Data stored in plain text
- **Single browser** - Data not synced across devices
- **Mock predictions** - Wait times are calculated estimates, not ML-based

## 🎯 Future Enhancements (Conceptual)

If this were a production system, consider adding:
- Backend API with Express.js and MongoDB
- Real-time WebSocket connections
- User authentication and role-based access
- Advanced ML models for wait time prediction
- Integration with hospital EHR systems
- SMS/email notifications for patients
- Appointment scheduling
- Medical history tracking
- Prescription management
- Billing integration

## 📝 License

This project is created for educational and demonstration purposes only.

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**

For questions or feedback, please refer to the Figma Make documentation.
