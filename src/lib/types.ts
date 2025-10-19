// Core data types for the clinic booking system

export interface Clinic {
  id: string;
  name: string;
  nameJa: string;
  description: string;
  descriptionJa: string;
  address: string;
  addressJa: string;
  phone: string;
  email: string;
  imageUrl: string;
  specialties: string[];
  specialtiesJa: string[];
}

export interface AppointmentSlot {
  id: string;
  clinicId: string;
  date: string; // ISO date string
  startTime: string; // HH:mm format
  duration: number; // minutes
  notes?: string;
  notesJa?: string;
  status: 'available' | 'booked';
  createdAt: string;
}

export interface BookingRequest {
  id: string;
  slotId: string;
  clinicId: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  message?: string;
  status: 'pending' | 'confirmed' | 'rejected';
  createdAt: string;
  updatedAt: string;
  notificationSent: boolean;
}

export type Language = 'en' | 'ja';

export interface AdminSession {
  clinicId: string;
  email: string;
  expiresAt: number;
}

