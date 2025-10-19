# Quick Start Guide

## 🚀 Get Running in 3 Steps

### 1️⃣ Install
\`\`\`bash
npm install
\`\`\`

### 2️⃣ Run
\`\`\`bash
npm run dev
\`\`\`

### 3️⃣ Visit
Open **http://localhost:3000** in your browser

---

## 🎭 Two User Journeys

### 👤 Patient Journey
1. Go to http://localhost:3000
2. Browse available appointments
3. Click "Request Booking" on any slot
4. Fill in your details
5. Get instant confirmation

### 👨‍⚕️ Admin Journey
1. Go to http://localhost:3000/admin
2. Login with:
   - **Email**: fusitashotta@gmail.com
   - **Password**: admin123
3. Create/edit/delete appointment slots
4. Manage booking requests (confirm/reject)

---

## 🌐 Language Toggle
Click **EN / 日本語** in the top right to switch languages instantly.

---

## 📱 Test Responsive Design
- Resize your browser window
- Or use Chrome DevTools (F12 → Toggle Device Toolbar)
- Try iPhone X viewport: 375 × 812

---

## ✅ What to Test

### Patient Features
- [ ] Browse clinics on homepage
- [ ] Filter slots by clinic
- [ ] Filter slots by date
- [ ] Click clinic card → view details
- [ ] Request booking → fill form → submit
- [ ] See confirmation modal with booking ID
- [ ] Toggle language to Japanese

### Admin Features
- [ ] Login with demo credentials
- [ ] View existing appointment slots
- [ ] Create new slot (click "Create New Slot")
- [ ] Edit existing slot
- [ ] Delete slot
- [ ] View booking requests
- [ ] Confirm a pending booking
- [ ] Reject a pending booking
- [ ] Logout

### Accessibility
- [ ] Tab through all elements
- [ ] Use Enter to activate buttons
- [ ] Use Escape to close modals
- [ ] Check focus indicators

### Animations
- [ ] Hover over cards (lift effect)
- [ ] Click buttons (subtle scale)
- [ ] Open modals (slide-up animation)
- [ ] Page load (fade-in with stagger)

---

## 🎨 Demo Clinics

1. **Sakura Medical Clinic** (clinic-001)
   - Specialties: General Medicine, Pediatrics, Dermatology
   - Admin: fusitashotta@gmail.com

2. **Tokyo Central Hospital** (clinic-002)
   - Specialties: Internal Medicine, Cardiology, Orthopedics
   - Admin: admin@tokyo-central.jp

3. **Harmony Wellness Center** (clinic-003)
   - Specialties: Preventive Medicine, Nutrition, Mental Health
   - Admin: admin@harmony-wellness.jp

**All passwords**: admin123

---

## 🧪 Run Tests
\`\`\`bash
npm test
\`\`\`

---

## 🏗️ Build for Production
\`\`\`bash
npm run build
npm start
\`\`\`

---

## 📚 More Documentation
- **README.md** - Full project documentation
- **SETUP.md** - Detailed setup instructions
- **SCREENSHOTS.md** - How to view all features
- **PROJECT_SUMMARY.md** - Technical overview

---

## ❓ Troubleshooting

**Problem**: Port 3000 already in use  
**Solution**: Run on different port: \`npm run dev -- -p 3001\`

**Problem**: Module errors  
**Solution**: \`rm -rf node_modules && npm install\`

**Problem**: Data seems wrong  
**Solution**: Check \`data/*.json\` files and reset if needed

---

## 🎉 That's It!

You now have a fully functional multi-clinic booking system running locally.

Enjoy exploring! ✨

