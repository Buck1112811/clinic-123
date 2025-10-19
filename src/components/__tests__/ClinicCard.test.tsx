import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ClinicCard from '../ClinicCard';
import { LanguageProvider } from '@/lib/contexts';
import { Clinic } from '@/lib/types';

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
  },
}));

// Mock next/link
jest.mock('next/link', () => {
  return ({ children, href }: any) => {
    return <a href={href}>{children}</a>;
  };
});

const mockClinic: Clinic = {
  id: 'clinic-001',
  name: 'Sakura Medical Clinic',
  nameJa: 'さくら医療クリニック',
  description: 'A modern family clinic',
  descriptionJa: '現代的なファミリークリニック',
  address: '1-2-3 Shibuya, Tokyo',
  addressJa: '東京都渋谷区1-2-3',
  phone: '+81-3-1234-5678',
  email: 'info@sakura-clinic.jp',
  imageUrl: '/images/clinic-1.jpg',
  specialties: ['General Medicine', 'Pediatrics'],
  specialtiesJa: ['一般内科', '小児科'],
};

describe('ClinicCard', () => {
  it('renders clinic information correctly', () => {
    render(
      <LanguageProvider>
        <ClinicCard clinic={mockClinic} availableSlots={5} />
      </LanguageProvider>
    );

    expect(screen.getByText('Sakura Medical Clinic')).toBeInTheDocument();
    expect(screen.getByText(/A modern family clinic/i)).toBeInTheDocument();
    expect(screen.getByText('General Medicine')).toBeInTheDocument();
    expect(screen.getByText('Pediatrics')).toBeInTheDocument();
    expect(screen.getByText(/1-2-3 Shibuya, Tokyo/i)).toBeInTheDocument();
  });

  it('displays available slots count when provided', () => {
    render(
      <LanguageProvider>
        <ClinicCard clinic={mockClinic} availableSlots={5} />
      </LanguageProvider>
    );

    expect(screen.getByText(/5/)).toBeInTheDocument();
  });

  it('has a link to clinic detail page', () => {
    render(
      <LanguageProvider>
        <ClinicCard clinic={mockClinic} />
      </LanguageProvider>
    );

    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/clinics/clinic-001');
  });
});

