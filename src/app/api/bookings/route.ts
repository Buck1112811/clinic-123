import { NextResponse } from 'next/server';
import { getBookings, createBooking, getBookingsByClinicId } from '@/lib/data';
import { BookingRequest } from '@/lib/types';

// GET /api/bookings - Get all bookings (with optional filters)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const clinicId = searchParams.get('clinicId');
    
    let bookings = clinicId ? getBookingsByClinicId(clinicId) : getBookings();
    
    // Sort by creation date (newest first)
    bookings.sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    
    return NextResponse.json(bookings);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch bookings' },
      { status: 500 }
    );
  }
}

// POST /api/bookings - Create new booking request
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    const newBooking: BookingRequest = {
      id: `booking-${Date.now()}`,
      slotId: body.slotId,
      clinicId: body.clinicId,
      patientName: body.patientName,
      patientEmail: body.patientEmail,
      patientPhone: body.patientPhone,
      message: body.message || '',
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      notificationSent: true, // Mock notification
    };
    
    const created = createBooking(newBooking);
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create booking' },
      { status: 500 }
    );
  }
}

