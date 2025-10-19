'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useLanguage } from '@/lib/contexts';
import { Clinic, AppointmentSlot } from '@/lib/types';
import SlotCard from '@/components/SlotCard';
import BookingModal from '@/components/BookingModal';

export default function ClinicDetailPage() {
  const params = useParams();
  const { language, t } = useLanguage();
  const [clinic, setClinic] = useState<Clinic | null>(null);
  const [slots, setSlots] = useState<AppointmentSlot[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSlot, setSelectedSlot] = useState<AppointmentSlot | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (params.id) {
      fetchClinicData(params.id as string);
    }
  }, [params.id]);

  const fetchClinicData = async (id: string) => {
    try {
      const [clinicRes, slotsRes] = await Promise.all([
        fetch(`/api/clinics/${id}`),
        fetch(`/api/slots?clinicId=${id}&status=available`),
      ]);

      if (clinicRes.ok) {
        const clinicData = await clinicRes.json();
        setClinic(clinicData);
      }

      if (slotsRes.ok) {
        const slotsData = await slotsRes.json();
        setSlots(slotsData);
      }
    } catch (error) {
      console.error('Failed to fetch clinic data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRequestBooking = (slot: AppointmentSlot) => {
    setSelectedSlot(slot);
    setIsModalOpen(true);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-neutral-600">{t.common.loading}</p>
        </div>
      </div>
    );
  }

  if (!clinic) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-neutral-600 text-lg mb-4">{t.clinics.noResults}</p>
          <Link
            href="/"
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            {t.common.back}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Clinic Header */}
      <section className="bg-gradient-soft from-primary-100 to-primary-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium mb-6 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            {t.common.back}
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl font-bold text-neutral-900 mb-4">
              {language === 'ja' ? clinic.nameJa : clinic.name}
            </h1>
            <p className="text-lg text-neutral-700 mb-6 max-w-3xl">
              {language === 'ja' ? clinic.descriptionJa : clinic.description}
            </p>

            {/* Contact Info */}
            <div className="flex flex-wrap gap-6 text-neutral-700">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{language === 'ja' ? clinic.addressJa : clinic.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>{clinic.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>{clinic.email}</span>
              </div>
            </div>

            {/* Specialties */}
            <div className="mt-6">
              <h3 className="text-sm font-semibold text-neutral-600 mb-2">{t.clinics.specialties}:</h3>
              <div className="flex flex-wrap gap-2">
                {(language === 'ja' ? clinic.specialtiesJa : clinic.specialties).map((specialty, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-white text-neutral-700 text-sm font-medium rounded-full shadow-sm"
                  >
                    {specialty}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Available Slots */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-neutral-900 mb-8">
            {t.slots.title}
          </h2>

          {slots.length > 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {slots.map(slot => (
                <motion.div
                  key={slot.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <SlotCard
                    slot={slot}
                    clinic={clinic}
                    onRequestBooking={handleRequestBooking}
                  />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="text-center py-12 bg-neutral-50 rounded-2xl">
              <p className="text-neutral-500 text-lg">{t.slots.noSlots}</p>
            </div>
          )}
        </div>
      </section>

      {/* Booking Modal */}
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        slot={selectedSlot}
        clinic={clinic}
      />
    </>
  );
}

