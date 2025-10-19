// Mock authentication system for clinic admins

export interface AdminCredentials {
  email: string;
  password: string;
  clinicId: string;
}

// Mock clinic admin accounts
const mockAdmins: AdminCredentials[] = [
  {
    email: 'fusitashotta@gmail.com',
    password: 'admin123',
    clinicId: 'clinic-001',
  },
  {
    email: 'admin@tokyo-central.jp',
    password: 'admin123',
    clinicId: 'clinic-002',
  },
  {
    email: 'admin@harmony-wellness.jp',
    password: 'admin123',
    clinicId: 'clinic-003',
  },
];

export function authenticateAdmin(email: string, password: string): AdminCredentials | null {
  const admin = mockAdmins.find(a => a.email === email && a.password === password);
  return admin || null;
}

// Client-side session management
export function saveAdminSession(clinicId: string, email: string) {
  if (typeof window !== 'undefined') {
    sessionStorage.setItem('adminSession', JSON.stringify({ clinicId, email }));
  }
}

export function getAdminSession(): { clinicId: string; email: string } | null {
  if (typeof window !== 'undefined') {
    const session = sessionStorage.getItem('adminSession');
    return session ? JSON.parse(session) : null;
  }
  return null;
}

export function clearAdminSession() {
  if (typeof window !== 'undefined') {
    sessionStorage.removeItem('adminSession');
  }
}

