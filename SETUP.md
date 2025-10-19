# Setup Instructions

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** 18.17 or later
- **npm** (comes with Node.js)

## Step-by-Step Setup

### 1. Navigate to Project Directory

\`\`\`bash
cd "E:/Developing/clinic site"
\`\`\`

### 2. Install Dependencies

\`\`\`bash
npm install
\`\`\`

This will install all required packages including:
- Next.js 14
- React 18
- TypeScript
- TailwindCSS
- Framer Motion
- date-fns
- Testing libraries

### 3. Verify Data Files

Ensure the following data files exist in the \`data/\` directory:
- \`data/clinics.json\` - Contains 3 demo clinics
- \`data/slots.json\` - Contains 12 appointment slots
- \`data/bookings.json\` - Empty array (bookings will be added as you use the app)

These files should already be created. If not, they will be auto-created on first API call.

### 4. Start Development Server

\`\`\`bash
npm run dev
\`\`\`

The application will start on **http://localhost:3000**

### 5. Access the Application

**Patient View:**
- Open http://localhost:3000 in your browser
- Browse clinics and available slots
- Request a booking
- Toggle between English and Japanese

**Admin View:**
- Navigate to http://localhost:3000/admin
- Login with demo credentials:
  - Email: \`fusitashotta@gmail.com\`
  - Password: \`admin123\`
- Manage appointment slots
- View and manage booking requests

## Testing

Run the test suite:

\`\`\`bash
npm test
\`\`\`

## Building for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## Troubleshooting

### Port Already in Use

If port 3000 is already in use:

\`\`\`bash
npm run dev -- -p 3001
\`\`\`

This will start the server on port 3001 instead.

### Module Not Found Errors

If you encounter module errors after installation:

\`\`\`bash
rm -rf node_modules package-lock.json
npm install
\`\`\`

### TypeScript Errors

If you see TypeScript errors:

\`\`\`bash
npm run build
\`\`\`

This will show any type errors that need fixing.

### Data Not Persisting

Data is stored in JSON files under the \`data/\` directory. These files are modified during runtime. If data seems incorrect:

1. Stop the dev server
2. Reset the JSON files to their original state (see \`data/\` directory)
3. Restart the dev server

## Browser Compatibility

The application works best on:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Features to Test

### Patient Flow
1. Browse the landing page
2. Filter slots by clinic or date
3. Click on a clinic card to see details
4. Request a booking for an available slot
5. View confirmation with booking ID
6. Toggle language to Japanese

### Admin Flow
1. Login to admin panel
2. Create a new appointment slot
3. Edit an existing slot
4. Delete a slot
5. View booking requests
6. Confirm or reject a booking

### Responsive Design
- Resize browser window to see responsive layouts
- Test on mobile devices using Chrome DevTools (F12 → Toggle Device Toolbar)
- Recommended mobile viewport: 375x812 (iPhone X)

### Accessibility
- Tab through all interactive elements
- Use Enter key to activate buttons
- Use Escape key to close modals
- Test with a screen reader if available

## Demo Accounts

### Clinic 1: Sakura Medical Clinic
- Email: fusitashotta@gmail.com
- Password: admin123
- Clinic ID: clinic-001

### Clinic 2: Tokyo Central Hospital
- Email: admin@tokyo-central.jp
- Password: admin123
- Clinic ID: clinic-002

### Clinic 3: Harmony Wellness Center
- Email: admin@harmony-wellness.jp
- Password: admin123
- Clinic ID: clinic-003

## Need Help?

If you encounter any issues:
1. Check the browser console for errors (F12)
2. Check the terminal where the dev server is running
3. Ensure all dependencies are installed correctly
4. Try restarting the development server

---

**Happy testing! 🎉**

