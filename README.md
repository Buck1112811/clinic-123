# MediBook - Multi-Clinic Appointment Booking System

A production-quality, full-featured appointment booking system for multiple clinics. Built with Next.js 14, TypeScript, TailwindCSS, and Framer Motion.

## 🌟 Features

### Patient Features
- **Browse Available Appointments**: View all available slots across multiple clinics
- **Advanced Filtering**: Filter by clinic, date, and sort by earliest/latest
- **Clinic Details**: Detailed clinic pages with specialties and contact information
- **Easy Booking**: Simple booking request flow with confirmation
- **Bilingual Support**: Toggle between English and Japanese (EN/日本語)
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Accessible**: Full keyboard navigation and ARIA attributes

### Clinic Admin Features
- **Secure Login**: Mock authentication for clinic administrators
- **Appointment Management**: Create, edit, and delete appointment slots
- **Booking Management**: View, confirm, or reject patient booking requests
- **Real-time Updates**: Instant feedback on all actions
- **Bilingual Support**: Manage content in both English and Japanese

### Technical Features
- **Next.js 14 App Router**: Modern React framework with server components
- **TypeScript**: Full type safety throughout the application
- **File-based Storage**: JSON files for data persistence (easy local testing)
- **RESTful API**: Clean API routes for all CRUD operations
- **Framer Motion**: Smooth, professional animations
- **TailwindCSS**: Beautiful, consistent styling with custom design tokens

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm

### Installation

1. **Install dependencies:**
\`\`\`bash
npm install
\`\`\`

2. **Run the development server:**
\`\`\`bash
npm run dev
\`\`\`

3. **Open your browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

\`\`\`
clinic-booking-system/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── api/               # API routes
│   │   │   ├── clinics/       # Clinic endpoints
│   │   │   ├── slots/         # Slot endpoints
│   │   │   └── bookings/      # Booking endpoints
│   │   ├── admin/             # Admin pages
│   │   │   ├── page.tsx       # Admin login
│   │   │   └── clinic/[id]/slots/
│   │   ├── clinics/[id]/      # Clinic detail page
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Patient landing page
│   │   └── globals.css        # Global styles
│   ├── components/            # Reusable components
│   │   ├── BookingModal.tsx
│   │   ├── ClinicCard.tsx
│   │   ├── DatePicker.tsx
│   │   ├── LanguageToggle.tsx
│   │   ├── Navigation.tsx
│   │   ├── SlotCard.tsx
│   │   └── __tests__/         # Component tests
│   └── lib/                   # Utilities and helpers
│       ├── auth.ts            # Mock authentication
│       ├── contexts.tsx       # React contexts
│       ├── data.ts            # Data access layer
│       ├── i18n.ts            # Internationalization
│       └── types.ts           # TypeScript types
├── data/                      # JSON data files
│   ├── clinics.json          # Clinic data (3 clinics)
│   ├── slots.json            # Appointment slots (12 slots)
│   └── bookings.json         # Booking requests
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
\`\`\`

## 🎨 Design System

### Color Palette
- **Primary (Rose/Pink)**: Accent color for CTAs and highlights
  - 500: #e05577 (Main)
  - 600: #ca3458 (Hover)
- **Neutral**: Base colors for text and backgrounds
  - 50-100: Light backgrounds
  - 600-900: Text colors

### Typography
- **Headings**: Inter (Latin) / Noto Sans JP (Japanese)
- **Body**: System font stack with fallbacks

### Components
- **Rounded corners**: 0.75rem - 1rem for premium feel
- **Soft shadows**: Subtle elevation for depth
- **Smooth animations**: Framer Motion for professional interactions

## 🔐 Admin Credentials (Demo)

The system includes three pre-configured clinic admin accounts:

| Clinic | Email | Password |
|--------|-------|----------|
| Sakura Medical Clinic | fusitashotta@gmail.com | admin123 |
| Tokyo Central Hospital | admin@tokyo-central.jp | admin123 |
| Harmony Wellness Center | admin@harmony-wellness.jp | admin123 |

## 📡 API Endpoints

### Clinics
- \`GET /api/clinics\` - Get all clinics
- \`GET /api/clinics/[id]\` - Get clinic by ID

### Appointment Slots
- \`GET /api/slots\` - Get all slots (supports ?clinicId and ?status filters)
- \`POST /api/slots\` - Create new slot
- \`GET /api/slots/[id]\` - Get slot by ID
- \`PUT /api/slots/[id]\` - Update slot
- \`DELETE /api/slots/[id]\` - Delete slot

### Bookings
- \`GET /api/bookings\` - Get all bookings (supports ?clinicId filter)
- \`POST /api/bookings\` - Create booking request
- \`GET /api/bookings/[id]\` - Get booking by ID
- \`PATCH /api/bookings/[id]\` - Update booking status

## 🧪 Testing

Run the test suite:

\`\`\`bash
npm test
\`\`\`

The project includes unit tests for key components:
- SlotCard component
- ClinicCard component

## 🌐 Internationalization

The application supports English and Japanese with a simple toggle in the navigation bar. All UI text and clinic information are available in both languages.

### Adding Translations
Edit \`src/lib/i18n.ts\` to add or modify translations.

## ♿ Accessibility

- **Keyboard Navigation**: Full support for keyboard-only users
- **ARIA Labels**: Proper labels for screen readers
- **Focus Indicators**: Clear focus states on all interactive elements
- **Semantic HTML**: Proper use of HTML5 semantic elements
- **Color Contrast**: WCAG AA compliant color combinations

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🔄 Data Flow

1. **Patient Books Appointment**:
   - Patient browses available slots
   - Selects a slot and fills booking form
   - Booking request created with "pending" status
   - Confirmation modal shown with mock email notification

2. **Clinic Admin Manages Request**:
   - Admin logs in to dashboard
   - Views pending booking requests
   - Confirms or rejects the booking
   - Status updates in real-time

## 🎯 Future Enhancements

- Real database integration (PostgreSQL/MongoDB)
- Email/SMS notifications via SendGrid/Twilio
- Payment integration for deposits
- Calendar view for appointments
- Patient account system
- Clinic staff management
- Multi-timezone support
- Advanced analytics dashboard

## 📄 License

This project is open source and available for educational purposes.

## 👨‍💻 Development

### Build for Production

\`\`\`bash
npm run build
npm start
\`\`\`

### Linting

\`\`\`bash
npm run lint
\`\`\`

## 📸 Screenshots

### Patient View - Landing Page
- Hero section with call-to-action
- "How It Works" section
- Featured clinics with available slots
- Browsable appointment slots with filters

### Patient View - Clinic Detail
- Detailed clinic information
- Contact details and specialties
- Available appointment slots
- Booking modal with form

### Admin View - Login
- Secure login form
- Demo credentials display
- Clean, professional design

### Admin View - Dashboard
- Appointment slot management
- Create/Edit/Delete slots
- Booking request management
- Confirm/Reject bookings

### Mobile Views
- Fully responsive on all screen sizes
- Touch-optimized interactions
- Hamburger menu (if implemented)

---

**Built with ❤️ using Next.js, TypeScript, and TailwindCSS**

