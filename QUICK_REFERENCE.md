# AcuityFlow AI - Quick Reference Card

## 🎯 5-Minute Overview

**What is it?** 
Hospital queue and bed management system with smart prioritization.

**Key Features:**
- ✅ Priority-based patient queue (Emergency/Moderate/Normal)
- ✅ Automatic wait time prediction
- ✅ Bed allocation tracking (ICU + General)
- ✅ Real-time updates and analytics
- ✅ Admin dashboard with charts

---

## 📄 Pages at a Glance

| Page | Purpose | Key Actions |
|------|---------|-------------|
| **Home** | Overview & navigation | Quick access to all features |
| **Register Patient** | Add new patients | Fill form, select severity, submit |
| **Queue Display** | Monitor waiting patients | View queue, update status, filter by severity |
| **Bed Management** | Allocate beds | Click bed → select patient → allocate |
| **Admin Dashboard** | View analytics | Monitor stats, view charts, reset data |

---

## 🎨 Color System

| Color | Meaning | Use Case |
|-------|---------|----------|
| 🔴 Red | Emergency / Critical | Highest priority patients, occupied ICU |
| 🟡 Yellow | Moderate / Warning | Medium priority, needs attention |
| 🟢 Green | Normal / Available | Standard priority, free beds |
| 🔵 Blue | Waiting / Info | Patient waiting in queue |
| 🟣 Purple | In Progress | Currently being treated |
| 🟠 Orange | Admin / System | Dashboard features |

---

## ⌨️ Common Actions

### Register a Patient
```
Navigate to: /register
Fill: Name, Age, Symptoms, Severity
Result: Auto-added to queue with wait time
```

### Check Queue
```
Navigate to: /queue
View: All waiting patients, sorted by priority
Filter: Emergency/Moderate/Normal
Action: Update status or remove patient
```

### Allocate Bed
```
Navigate to: /beds
Click: Any green (available) bed
Select: Patient from dropdown
Result: Bed assigned, patient linked
```

### Release Bed
```
Navigate to: /beds
Find: Red (occupied) bed
Click: "Release Bed" button
Result: Bed available again
```

### View Analytics
```
Navigate to: /dashboard
See: Real-time charts and statistics
Charts: Queue priority, bed occupancy, doctor utilization
```

---

## 📊 Data Structure

### Patient Object
```typescript
{
  id: "1234567890",
  name: "John Doe",
  age: 45,
  symptoms: "Chest pain",
  severity: "Emergency",
  status: "Waiting",
  registeredAt: Date,
  estimatedWaitTime: 15,  // minutes
  queuePosition: 1
}
```

### Bed Object
```typescript
{
  id: "icu1",
  bedNumber: "ICU-101",
  type: "ICU",
  isOccupied: true,
  patientId: "1234567890",
  patientName: "John Doe",
  admittedAt: Date
}
```

---

## 🔢 Default Numbers

- **Total Beds:** 15 (5 ICU + 10 General)
- **Sample Patients:** 5 pre-loaded
- **Doctors:** 4 with different specialties
- **Avg Wait Time Calculation:** 20 min per patient
- **Auto-refresh:** Queue (5s), Dashboard (10s)

---

## 🚨 Severity Guide

### Emergency (Red)
**Priority:** 1st
**Examples:** Chest pain, severe bleeding, breathing difficulty
**Wait Time:** Immediate to 5 minutes

### Moderate (Yellow)
**Priority:** 2nd
**Examples:** High fever, severe pain, persistent vomiting
**Wait Time:** 15-30 minutes

### Normal (Green)
**Priority:** 3rd
**Examples:** Minor illness, routine checkup, prescription refills
**Wait Time:** 30-60+ minutes

---

## 🔄 Status Flow

```
Registration
    ↓
Waiting (Blue)
    ↓
In Progress (Purple)
    ↓
Completed (Green)
```

---

## 🛠️ Troubleshooting

| Problem | Solution |
|---------|----------|
| Data not showing | Refresh page or click "Reset to Sample Data" |
| Queue not updating | Enable auto-refresh toggle |
| Can't allocate bed | Ensure bed is available (green) and patient exists |
| Charts empty | Verify patients/beds exist, check browser console |
| Lost data | Data stored in localStorage - clearing browser deletes it |

---

## 📈 Statistics Explained

### Queue Stats
- **Total in Queue:** All waiting patients
- **By Severity:** Count of Emergency/Moderate/Normal
- **Avg Wait Time:** Mean estimated wait across all patients

### Bed Stats
- **Total Beds:** 15 (fixed)
- **Available:** Not currently assigned
- **Occupied:** Has patient assigned
- **ICU/General Occupancy:** % of beds occupied in each ward

### Doctor Stats
- **Utilization:** (Current Patients / Max Capacity) × 100%
- **Available:** Below max capacity
- **Busy:** At or near max capacity

---

## 💡 Pro Tips

1. **Emergency Priority:** Always appears at top of queue
2. **Auto-Refresh:** Keep enabled for real-time monitoring
3. **Bed Allocation:** Click green bed to quickly assign
4. **Queue Filtering:** Use dropdown to focus on specific severity
5. **Dashboard Reset:** Use to restore demo data anytime
6. **Mobile Friendly:** Works on all devices
7. **LocalStorage:** Data persists across page refreshes
8. **Toast Notifications:** Watch for success/error messages

---

## 🔑 Keyboard Shortcuts

Currently not implemented, but potential additions:
- `Ctrl/Cmd + K` - Quick search patients
- `Ctrl/Cmd + N` - New patient registration
- `Ctrl/Cmd + Q` - Go to queue
- `Ctrl/Cmd + B` - Go to beds
- `Ctrl/Cmd + D` - Go to dashboard

---

## 📞 Quick Help

**Can't find a feature?**
- Check the navigation bar at top
- All pages accessible from home page cards
- Use browser back button to navigate

**Data disappeared?**
- Click "Reset to Sample Data" in Admin Dashboard
- Or refresh the page

**Want to start fresh?**
- Admin Dashboard → "Reset to Sample Data"
- Or clear browser localStorage

---

## 📱 Responsive Breakpoints

- **Mobile:** < 768px (stacked layouts)
- **Tablet:** 768px - 1024px (2-column grids)
- **Desktop:** > 1024px (full multi-column layouts)

---

## 🎓 Learning Path

**Beginner:**
1. Explore Home page
2. Register a test patient
3. View them in Queue Display
4. Update their status

**Intermediate:**
1. Allocate a bed to patient
2. Monitor queue with filters
3. Check Admin Dashboard charts

**Advanced:**
1. Register multiple patients with different severities
2. Observe priority queue ordering
3. Manage full bed allocation workflow
4. Analyze patterns in dashboard

---

**🏥 Ready to manage your hospital efficiently!**

For detailed documentation, see README.md
For technical setup, see SETUP_GUIDE.md
