import { NextResponse } from 'next/server';
import { getSlotById, updateSlot, deleteSlot } from '@/lib/data';

// GET /api/slots/[id] - Get slot by ID
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const slot = getSlotById(params.id);
    
    if (!slot) {
      return NextResponse.json(
        { error: 'Slot not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(slot);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch slot' },
      { status: 500 }
    );
  }
}

// PUT /api/slots/[id] - Update slot
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const updated = updateSlot(params.id, body);
    
    if (!updated) {
      return NextResponse.json(
        { error: 'Slot not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update slot' },
      { status: 500 }
    );
  }
}

// DELETE /api/slots/[id] - Delete slot
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const success = deleteSlot(params.id);
    
    if (!success) {
      return NextResponse.json(
        { error: 'Slot not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete slot' },
      { status: 500 }
    );
  }
}

