import { NextResponse } from 'next/server';
import { getClinics } from '@/lib/data';

// GET /api/clinics - Get all clinics
export async function GET() {
  try {
    const clinics = getClinics();
    return NextResponse.json(clinics);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch clinics' },
      { status: 500 }
    );
  }
}

