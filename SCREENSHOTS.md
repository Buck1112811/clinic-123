# Screenshots Guide

## How to View the Application

Since this is a code-based delivery, here's how to view the different screens:

### Patient-Facing Pages

1. **Landing Page (Desktop & Mobile)**
   - URL: `http://localhost:3000`
   - Features visible:
     - Hero section with gradient background
     - "How It Works" 3-step guide
     - Featured clinics grid
     - Available appointment slots with filters
     - Language toggle in navigation (EN/日本語)

2. **Clinic Detail Page (Desktop & Mobile)**
   - URL: `http://localhost:3000/clinics/clinic-001`
   - Features visible:
     - Clinic header with gradient background
     - Full clinic information (description, address, phone, email)
     - Specialty tags
     - Available slots for that clinic
     - Booking modal when clicking "Request Booking"

3. **Booking Modal**
   - Trigger: Click "Request Booking" on any available slot
   - Features visible:
     - Slot information summary
     - Patient information form (name, email, phone)
     - Message field (optional)
     - Animated confirmation screen after submission
     - Mock email notification indicator

### Admin Pages

4. **Admin Login (Desktop & Mobile)**
   - URL: `http://localhost:3000/admin`
   - Features visible:
     - Professional login form
     - Demo credentials displayed in info box
     - Gradient logo
     - Error state when invalid credentials entered

5. **Admin Dashboard - Slot Management (Desktop & Mobile)**
   - URL: `http://localhost:3000/admin/clinic/clinic-001/slots`
   - Login with: fusitashotta@gmail.com / admin123
   - Features visible:
     - Clinic name in header
     - "Create New Slot" button
     - List of appointment slots with Edit/Delete actions
     - Booking requests section
     - Confirm/Reject buttons for pending bookings
     - Create/Edit slot modal

6. **Create Slot Modal**
   - Trigger: Click "Create New Slot" in admin dashboard
   - Features visible:
     - Date picker with calendar icon
     - Time input
     - Duration selector (15/30/45/60 minutes)
     - Notes in English and Japanese
     - Save/Cancel buttons

7. **Booking Management**
   - In admin dashboard, scroll to "Booking Requests"
   - Features visible:
     - Patient information display
     - Booking status badges (pending/confirmed/rejected)
     - Slot date and time information
     - Action buttons to confirm or reject

## Responsive Breakpoints to Test

### Desktop (1280px+)
- 3-column grid for clinics and slots
- Expanded navigation
- Side-by-side layouts

### Tablet (768px - 1279px)
- 2-column grid for clinics and slots
- Adjusted spacing
- Touch-friendly button sizes

### Mobile (320px - 767px)
- Single column layouts
- Stacked navigation
- Full-width cards
- Thumb-friendly tap targets

## Animation Demonstrations

1. **Hover Effects**
   - Hover over clinic cards (lift effect)
   - Hover over slot cards (subtle scale)
   - Hover over buttons (slight scale)

2. **Page Transitions**
   - Fade-in animations on page load
   - Stagger animation on card grids

3. **Modal Animations**
   - Backdrop fade-in
   - Modal slide-up with scale
   - Success checkmark animation in confirmation

4. **Language Toggle**
   - Smooth sliding background indicator
   - Instant content update

## Accessibility Features to Test

1. **Keyboard Navigation**
   - Tab through all interactive elements
   - Enter to activate buttons
   - Escape to close modals

2. **Screen Reader**
   - All images have alt text
   - Form inputs have labels
   - Buttons have descriptive aria-labels
   - Modal has role="dialog" and aria-modal

3. **Focus Indicators**
   - Clear blue ring on focused elements
   - Visible focus on all interactive elements

## Color Palette in Action

- **Primary Rose/Pink**: CTAs, accents, status badges
- **Neutral Grays**: Text, borders, backgrounds
- **Success Green**: Available status, confirmation
- **Warning Yellow**: Pending status
- **Error Red**: Rejected status, delete actions

## Typography

- **Headings**: Bold, hierarchical sizing (2xl to 4xl)
- **Body Text**: Clean, readable 14-16px
- **Small Text**: 12-13px for metadata
- **Japanese Text**: Noto Sans JP font applied automatically when language is Japanese

## To Generate Actual Screenshots

Use these commands in your browser DevTools:

### Desktop Screenshots (1920x1080)
1. Set viewport to 1920x1080
2. Open page
3. Use browser screenshot tool or Cmd/Ctrl + Shift + S

### Mobile Screenshots (375x812 - iPhone X)
1. Open DevTools (F12)
2. Toggle device toolbar
3. Select "iPhone X" or set custom 375x812
4. Capture screenshot

### Recommended Pages to Capture
1. Landing page - desktop
2. Landing page - mobile
3. Clinic detail - desktop
4. Booking modal - desktop
5. Admin login - desktop
6. Admin dashboard - desktop
7. Admin dashboard - mobile

---

**Note**: Since this is a code delivery, reviewers can run the application locally and view all screens in real-time with full interactivity and animations.

