import { NextResponse } from 'next/server';
import { getSlots, createSlot } from '@/lib/data';
import { AppointmentSlot } from '@/lib/types';

// GET /api/slots - Get all slots (with optional filters)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const clinicId = searchParams.get('clinicId');
    const status = searchParams.get('status');
    
    let slots = getSlots();
    
    // Filter by clinic
    if (clinicId) {
      slots = slots.filter(s => s.clinicId === clinicId);
    }
    
    // Filter by status
    if (status) {
      slots = slots.filter(s => s.status === status);
    }
    
    // Sort by date and time (earliest first)
    slots.sort((a, b) => {
      const dateCompare = a.date.localeCompare(b.date);
      if (dateCompare !== 0) return dateCompare;
      return a.startTime.localeCompare(b.startTime);
    });
    
    return NextResponse.json(slots);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch slots' },
      { status: 500 }
    );
  }
}

// POST /api/slots - Create new slot
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    const newSlot: AppointmentSlot = {
      id: `slot-${Date.now()}`,
      clinicId: body.clinicId,
      date: body.date,
      startTime: body.startTime,
      duration: body.duration,
      notes: body.notes,
      notesJa: body.notesJa,
      status: 'available',
      createdAt: new Date().toISOString(),
    };
    
    const created = createSlot(newSlot);
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create slot' },
      { status: 500 }
    );
  }
}

