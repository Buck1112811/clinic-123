import { NextResponse } from 'next/server';
import { getClinicById } from '@/lib/data';

// GET /api/clinics/[id] - Get clinic by ID
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const clinic = getClinicById(params.id);
    
    if (!clinic) {
      return NextResponse.json(
        { error: 'Clinic not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(clinic);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch clinic' },
      { status: 500 }
    );
  }
}

