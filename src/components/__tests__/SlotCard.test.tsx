import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import SlotCard from '../SlotCard';
import { LanguageProvider } from '@/lib/contexts';
import { AppointmentSlot, Clinic } from '@/lib/types';

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
  },
}));

const mockSlot: AppointmentSlot = {
  id: 'slot-001',
  clinicId: 'clinic-001',
  date: '2025-10-25',
  startTime: '09:00',
  duration: 30,
  notes: 'General checkup available',
  status: 'available',
  createdAt: '2025-10-19T10:00:00Z',
};

const mockClinic: Clinic = {
  id: 'clinic-001',
  name: 'Test Clinic',
  nameJa: 'テストクリニック',
  description: 'A test clinic',
  descriptionJa: 'テスト用クリニック',
  address: '123 Test St',
  addressJa: 'テスト町123',
  phone: '+81-3-1234-5678',
  email: 'test@clinic.jp',
  imageUrl: '/test.jpg',
  specialties: ['General Medicine'],
  specialtiesJa: ['一般内科'],
};

describe('SlotCard', () => {
  it('renders slot information correctly', () => {
    const mockOnRequest = jest.fn();
    
    render(
      <LanguageProvider>
        <SlotCard 
          slot={mockSlot} 
          clinic={mockClinic} 
          onRequestBooking={mockOnRequest}
          showClinicName
        />
      </LanguageProvider>
    );

    // Check if essential information is rendered
    expect(screen.getByText(/Oct 25, 2025/i)).toBeInTheDocument();
    expect(screen.getByText(/09:00/)).toBeInTheDocument();
    expect(screen.getByText(/30/)).toBeInTheDocument();
    expect(screen.getByText(/Test Clinic/i)).toBeInTheDocument();
  });

  it('calls onRequestBooking when button is clicked', () => {
    const mockOnRequest = jest.fn();
    
    render(
      <LanguageProvider>
        <SlotCard 
          slot={mockSlot} 
          clinic={mockClinic} 
          onRequestBooking={mockOnRequest}
        />
      </LanguageProvider>
    );

    const button = screen.getByRole('button');
    fireEvent.click(button);
    
    expect(mockOnRequest).toHaveBeenCalledWith(mockSlot);
  });

  it('does not show booking button when slot is booked', () => {
    const bookedSlot = { ...mockSlot, status: 'booked' as const };
    
    render(
      <LanguageProvider>
        <SlotCard 
          slot={bookedSlot} 
          clinic={mockClinic} 
          onRequestBooking={jest.fn()}
        />
      </LanguageProvider>
    );

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});

