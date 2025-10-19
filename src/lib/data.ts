// Data access layer for file-based JSON storage
import fs from 'fs';
import path from 'path';
import { Clinic, AppointmentSlot, BookingRequest } from './types';

const dataDir = path.join(process.cwd(), 'data');

// Ensure data directory exists
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Helper functions to read/write JSON files
function readJSON<T>(filename: string): T[] {
  try {
    const filePath = path.join(dataDir, filename);
    if (!fs.existsSync(filePath)) {
      return [];
    }
    const content = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(content);
  } catch (error) {
    console.error(`Error reading ${filename}:`, error);
    return [];
  }
}

function writeJSON<T>(filename: string, data: T[]): void {
  try {
    const filePath = path.join(dataDir, filename);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error(`Error writing ${filename}:`, error);
  }
}

// Clinics
export function getClinics(): Clinic[] {
  return readJSON<Clinic>('clinics.json');
}

export function getClinicById(id: string): Clinic | undefined {
  const clinics = getClinics();
  return clinics.find(c => c.id === id);
}

// Appointment Slots
export function getSlots(): AppointmentSlot[] {
  return readJSON<AppointmentSlot>('slots.json');
}

export function getSlotById(id: string): AppointmentSlot | undefined {
  const slots = getSlots();
  return slots.find(s => s.id === id);
}

export function getSlotsByClinicId(clinicId: string): AppointmentSlot[] {
  const slots = getSlots();
  return slots.filter(s => s.clinicId === clinicId);
}

export function createSlot(slot: AppointmentSlot): AppointmentSlot {
  const slots = getSlots();
  slots.push(slot);
  writeJSON('slots.json', slots);
  return slot;
}

export function updateSlot(id: string, updates: Partial<AppointmentSlot>): AppointmentSlot | null {
  const slots = getSlots();
  const index = slots.findIndex(s => s.id === id);
  if (index === -1) return null;
  
  slots[index] = { ...slots[index], ...updates };
  writeJSON('slots.json', slots);
  return slots[index];
}

export function deleteSlot(id: string): boolean {
  const slots = getSlots();
  const filtered = slots.filter(s => s.id !== id);
  if (filtered.length === slots.length) return false;
  
  writeJSON('slots.json', filtered);
  return true;
}

// Bookings
export function getBookings(): BookingRequest[] {
  return readJSON<BookingRequest>('bookings.json');
}

export function getBookingById(id: string): BookingRequest | undefined {
  const bookings = getBookings();
  return bookings.find(b => b.id === id);
}

export function getBookingsByClinicId(clinicId: string): BookingRequest[] {
  const bookings = getBookings();
  return bookings.filter(b => b.clinicId === clinicId);
}

export function createBooking(booking: BookingRequest): BookingRequest {
  const bookings = getBookings();
  bookings.push(booking);
  writeJSON('bookings.json', bookings);
  return booking;
}

export function updateBooking(id: string, updates: Partial<BookingRequest>): BookingRequest | null {
  const bookings = getBookings();
  const index = bookings.findIndex(b => b.id === id);
  if (index === -1) return null;
  
  bookings[index] = { ...bookings[index], ...updates, updatedAt: new Date().toISOString() };
  writeJSON('bookings.json', bookings);
  return bookings[index];
}

