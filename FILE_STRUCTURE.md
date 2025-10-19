# Complete File Structure

\`\`\`
clinic-booking-system/
│
├── 📄 Configuration Files
│   ├── package.json              # Dependencies and scripts
│   ├── tsconfig.json             # TypeScript configuration
│   ├── tailwind.config.ts        # Design tokens and theme
│   ├── next.config.js            # Next.js configuration
│   ├── postcss.config.js         # PostCSS for Tailwind
│   ├── jest.config.js            # Jest testing setup
│   ├── jest.setup.js             # Jest setup file
│   ├── .eslintrc.json            # ESLint rules
│   ├── .eslintignore             # ESLint ignore patterns
│   └── .gitignore                # Git ignore patterns
│
├── 📚 Documentation
│   ├── README.md                 # Main project documentation
│   ├── SETUP.md                  # Setup instructions
│   ├── QUICK_START.md            # Quick start guide
│   ├── SCREENSHOTS.md            # Screenshot guide
│   ├── PROJECT_SUMMARY.md        # Technical summary
│   └── FILE_STRUCTURE.md         # This file
│
├── 💾 Data Files
│   └── data/
│       ├── clinics.json          # 3 demo clinics (bilingual)
│       ├── slots.json            # 12 appointment slots
│       └── bookings.json         # Booking requests (dynamic)
│
├── 🌐 Public Assets
│   └── public/
│       ├── robots.txt            # SEO robots file
│       └── images/               # Clinic images directory
│           └── .gitkeep
│
└── 💻 Source Code
    └── src/
        │
        ├── 🎨 Styling
        │   └── app/
        │       └── globals.css   # Global styles + Tailwind
        │
        ├── 📄 Pages & Layouts
        │   └── app/
        │       ├── layout.tsx            # Root layout (navigation + footer)
        │       ├── page.tsx              # Patient landing page
        │       │
        │       ├── clinics/
        │       │   └── [id]/
        │       │       └── page.tsx      # Clinic detail page
        │       │
        │       └── admin/
        │           ├── page.tsx          # Admin login
        │           └── clinic/
        │               └── [id]/
        │                   └── slots/
        │                       └── page.tsx  # Admin dashboard
        │
        ├── 🔌 API Routes
        │   └── app/api/
        │       ├── clinics/
        │       │   ├── route.ts          # GET all clinics
        │       │   └── [id]/
        │       │       └── route.ts      # GET clinic by ID
        │       │
        │       ├── slots/
        │       │   ├── route.ts          # GET all, POST create
        │       │   └── [id]/
        │       │       └── route.ts      # GET, PUT, DELETE slot
        │       │
        │       └── bookings/
        │           ├── route.ts          # GET all, POST create
        │           └── [id]/
        │               └── route.ts      # GET, PATCH booking
        │
        ├── 🧩 Components
        │   └── components/
        │       ├── ClinicCard.tsx        # Clinic display card
        │       ├── SlotCard.tsx          # Appointment slot card
        │       ├── BookingModal.tsx      # Booking form + confirmation
        │       ├── DatePicker.tsx        # Date input component
        │       ├── LanguageToggle.tsx    # EN/JP switcher
        │       ├── Navigation.tsx        # Main navigation bar
        │       │
        │       └── __tests__/            # Unit tests
        │           ├── ClinicCard.test.tsx
        │           └── SlotCard.test.tsx
        │
        └── 📚 Libraries & Utilities
            └── lib/
                ├── types.ts              # TypeScript definitions
                ├── data.ts               # Data access layer (JSON)
                ├── i18n.ts               # Translations (EN/JP)
                ├── contexts.tsx          # React contexts (Language)
                └── auth.ts               # Mock authentication
\`\`\`

## File Count Summary

- **Configuration**: 11 files
- **Documentation**: 6 files
- **Data Files**: 3 files
- **Source Files**: 26 files
- **Total**: ~46 files

## Key Entry Points

### For Users
- **Patient**: \`src/app/page.tsx\`
- **Clinic Detail**: \`src/app/clinics/[id]/page.tsx\`
- **Admin Login**: \`src/app/admin/page.tsx\`
- **Admin Dashboard**: \`src/app/admin/clinic/[id]/slots/page.tsx\`

### For Developers
- **Types**: \`src/lib/types.ts\`
- **Data Layer**: \`src/lib/data.ts\`
- **Translations**: \`src/lib/i18n.ts\`
- **API Contracts**: \`src/app/api/**/route.ts\`

## Important Directories

- \`src/app/\` - Next.js pages and API routes
- \`src/components/\` - Reusable React components
- \`src/lib/\` - Utilities and business logic
- \`data/\` - JSON data storage
- \`public/\` - Static assets

## Development Files

- Run \`npm run dev\` to start
- Edit files in \`src/\`
- Data persists in \`data/*.json\`
- Tests in \`src/components/__tests__/\`

