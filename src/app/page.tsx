'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/lib/contexts';
import { Clinic, AppointmentSlot } from '@/lib/types';
import SlotCard from '@/components/SlotCard';
import ClinicCard from '@/components/ClinicCard';
import BookingModal from '@/components/BookingModal';

export default function HomePage() {
  const { t } = useLanguage();
  const [clinics, setClinics] = useState<Clinic[]>([]);
  const [slots, setSlots] = useState<AppointmentSlot[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSlot, setSelectedSlot] = useState<AppointmentSlot | null>(null);
  const [selectedClinic, setSelectedClinic] = useState<Clinic | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterClinicId, setFilterClinicId] = useState<string>('all');
  const [filterDate, setFilterDate] = useState<string>('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [clinicsRes, slotsRes] = await Promise.all([
        fetch('/api/clinics'),
        fetch('/api/slots?status=available'),
      ]);

      const clinicsData = await clinicsRes.json();
      const slotsData = await slotsRes.json();

      setClinics(clinicsData);
      setSlots(slotsData);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRequestBooking = (slot: AppointmentSlot) => {
    const clinic = clinics.find(c => c.id === slot.clinicId);
    if (clinic) {
      setSelectedSlot(slot);
      setSelectedClinic(clinic);
      setIsModalOpen(true);
    }
  };

  // Filter slots
  const filteredSlots = slots.filter(slot => {
    if (filterClinicId !== 'all' && slot.clinicId !== filterClinicId) return false;
    if (filterDate && slot.date !== filterDate) return false;
    return true;
  });

  // Calculate available slots per clinic
  const clinicSlotCounts = clinics.map(clinic => ({
    clinic,
    count: slots.filter(s => s.clinicId === clinic.id).length,
  }));

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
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

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-primary-50/30 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 mb-6 text-balance">
              {t.home.title}
            </h1>
            <p className="text-lg sm:text-xl text-neutral-600 mb-8 text-balance">
              {t.home.subtitle}
            </p>
            <motion.a
              href="#available-slots"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all shadow-soft-lg"
            >
              {t.home.browseSlots}
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-neutral-900 mb-12">
            {t.home.howItWorks}
          </h2>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                title: t.home.step1Title,
                description: t.home.step1Description,
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                ),
              },
              {
                title: t.home.step2Title,
                description: t.home.step2Description,
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                ),
              },
              {
                title: t.home.step3Title,
                description: t.home.step3Description,
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ),
              },
            ].map((step, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="text-center p-6 rounded-2xl bg-neutral-50 hover:bg-neutral-100 transition-colors"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-4">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">{step.title}</h3>
                <p className="text-neutral-600">{step.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Clinics */}
      <section className="py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-neutral-900 mb-8">
            {t.clinics.title}
          </h2>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {clinicSlotCounts.map(({ clinic, count }) => (
              <motion.div key={clinic.id} variants={itemVariants}>
                <ClinicCard clinic={clinic} availableSlots={count} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Available Slots */}
      <section id="available-slots" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-neutral-900 mb-8">
            {t.slots.title}
          </h2>

          {/* Filters */}
          <div className="mb-8 flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label htmlFor="clinic-filter" className="block text-sm font-medium text-neutral-700 mb-2">
                {t.slots.filterByClinic}
              </label>
              <select
                id="clinic-filter"
                value={filterClinicId}
                onChange={(e) => setFilterClinicId(e.target.value)}
                className="w-full px-4 py-2.5 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">{t.slots.allClinics}</option>
                {clinics.map(clinic => (
                  <option key={clinic.id} value={clinic.id}>
                    {clinic.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex-1">
              <label htmlFor="date-filter" className="block text-sm font-medium text-neutral-700 mb-2">
                {t.slots.filterByDate}
              </label>
              <input
                type="date"
                id="date-filter"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="w-full px-4 py-2.5 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Slots Grid */}
          {filteredSlots.length > 0 ? (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredSlots.map(slot => {
                const clinic = clinics.find(c => c.id === slot.clinicId);
                return (
                  <motion.div key={slot.id} variants={itemVariants}>
                    <SlotCard
                      slot={slot}
                      clinic={clinic}
                      onRequestBooking={handleRequestBooking}
                      showClinicName
                    />
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <div className="text-center py-12">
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
        clinic={selectedClinic}
      />
    </>
  );
}

