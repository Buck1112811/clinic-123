'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppointmentSlot, Clinic } from '@/lib/types';
import { useLanguage } from '@/lib/contexts';
import { format } from 'date-fns';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  slot: AppointmentSlot | null;
  clinic: Clinic | null;
}

export default function BookingModal({ isOpen, onClose, slot, clinic }: BookingModalProps) {
  const { language, t } = useLanguage();
  const [formData, setFormData] = useState({
    patientName: '',
    patientEmail: '',
    patientPhone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [bookingId, setBookingId] = useState('');

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      setFormData({
        patientName: '',
        patientEmail: '',
        patientPhone: '',
        message: '',
      });
      setShowConfirmation(false);
      setBookingId('');
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!slot || !clinic) return;

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slotId: slot.id,
          clinicId: clinic.id,
          ...formData,
        }),
      });

      if (response.ok) {
        const booking = await response.json();
        setBookingId(booking.id);
        setShowConfirmation(true);
      }
    } catch (error) {
      console.error('Failed to create booking:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setShowConfirmation(false);
    }, 300);
  };

  if (!slot || !clinic) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            aria-hidden="true"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-white rounded-2xl shadow-soft-lg max-w-md w-full p-6 relative"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
              >
                {/* Close Button */}
                <button
                  onClick={handleClose}
                  className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-600 transition-colors"
                  aria-label={t.common.close}
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                {showConfirmation ? (
                  // Confirmation Screen
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-4"
                  >
                    {/* Success Icon */}
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', delay: 0.2 }}
                      className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"
                    >
                      <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </motion.div>

                    <h2 id="modal-title" className="text-2xl font-bold text-neutral-900 mb-2">
                      {t.booking.confirmationTitle}
                    </h2>
                    <p className="text-neutral-600 mb-6">
                      {t.booking.confirmationMessage}
                    </p>

                    {/* Booking Details */}
                    <div className="bg-neutral-50 rounded-xl p-4 mb-6 text-left">
                      <div className="text-sm space-y-2">
                        <div>
                          <span className="text-neutral-500">{t.booking.requestId}:</span>
                          <span className="ml-2 font-mono font-semibold text-neutral-900">{bookingId}</span>
                        </div>
                        <div className="pt-2 border-t border-neutral-200">
                          <div className="flex items-center gap-2 text-green-600">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            <span className="text-sm">{t.booking.notificationSent}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleClose}
                      className="w-full py-3 px-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-medium rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all"
                    >
                      {t.booking.backToHome}
                    </motion.button>
                  </motion.div>
                ) : (
                  // Booking Form
                  <>
                    <h2 id="modal-title" className="text-2xl font-bold text-neutral-900 mb-2">
                      {t.booking.title}
                    </h2>

                    {/* Slot Info */}
                    <div className="bg-primary-50 rounded-xl p-4 mb-6">
                      <div className="text-sm space-y-1">
                        <p className="font-semibold text-primary-900">
                          {language === 'ja' ? clinic.nameJa : clinic.name}
                        </p>
                        <p className="text-primary-700">
                          {format(new Date(slot.date), 'MMM dd, yyyy')} • {slot.startTime} ({slot.duration} {t.slots.minutes})
                        </p>
                      </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      {/* Name */}
                      <div>
                        <label htmlFor="patientName" className="block text-sm font-medium text-neutral-700 mb-1">
                          {t.booking.patientName} *
                        </label>
                        <input
                          type="text"
                          id="patientName"
                          required
                          value={formData.patientName}
                          onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                          placeholder={t.booking.patientNamePlaceholder}
                          className="w-full px-4 py-2.5 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <label htmlFor="patientEmail" className="block text-sm font-medium text-neutral-700 mb-1">
                          {t.booking.patientEmail} *
                        </label>
                        <input
                          type="email"
                          id="patientEmail"
                          required
                          value={formData.patientEmail}
                          onChange={(e) => setFormData({ ...formData, patientEmail: e.target.value })}
                          placeholder={t.booking.patientEmailPlaceholder}
                          className="w-full px-4 py-2.5 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                        />
                      </div>

                      {/* Phone */}
                      <div>
                        <label htmlFor="patientPhone" className="block text-sm font-medium text-neutral-700 mb-1">
                          {t.booking.patientPhone} *
                        </label>
                        <input
                          type="tel"
                          id="patientPhone"
                          required
                          value={formData.patientPhone}
                          onChange={(e) => setFormData({ ...formData, patientPhone: e.target.value })}
                          placeholder={t.booking.patientPhonePlaceholder}
                          className="w-full px-4 py-2.5 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                        />
                      </div>

                      {/* Message */}
                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-neutral-700 mb-1">
                          {t.booking.message}
                        </label>
                        <textarea
                          id="message"
                          rows={3}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder={t.booking.messagePlaceholder}
                          className="w-full px-4 py-2.5 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"
                        />
                      </div>

                      {/* Submit Button */}
                      <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                        whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                        className="w-full py-3 px-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-medium rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? t.common.loading : t.booking.submitRequest}
                      </motion.button>
                    </form>
                  </>
                )}
              </motion.div>
            </div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

