'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { format, parse } from 'date-fns';
import { AppointmentSlot, Clinic } from '@/lib/types';
import { useLanguage } from '@/lib/contexts';

interface SlotCardProps {
  slot: AppointmentSlot;
  clinic?: Clinic;
  onRequestBooking?: (slot: AppointmentSlot) => void;
  showClinicName?: boolean;
}

export default function SlotCard({ 
  slot, 
  clinic, 
  onRequestBooking, 
  showClinicName = false 
}: SlotCardProps) {
  const { language, t } = useLanguage();

  const formattedDate = format(new Date(slot.date), 'MMM dd, yyyy');
  const isAvailable = slot.status === 'available';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={isAvailable ? { scale: 1.02 } : {}}
      className={`bg-white rounded-xl shadow-soft p-5 border-2 transition-all ${
        isAvailable 
          ? 'border-transparent hover:border-primary-200 hover:shadow-soft-lg' 
          : 'border-neutral-200 opacity-60'
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          {showClinicName && clinic && (
            <h4 className="text-sm font-semibold text-primary-600 mb-1">
              {language === 'ja' ? clinic.nameJa : clinic.name}
            </h4>
          )}
          <div className="flex items-center gap-2 text-neutral-900">
            <svg className="w-5 h-5 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="font-bold">{formattedDate}</span>
          </div>
        </div>
        
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
          isAvailable 
            ? 'bg-green-100 text-green-700' 
            : 'bg-neutral-100 text-neutral-600'
        }`}>
          {isAvailable ? t.slots.available : t.slots.booked}
        </span>
      </div>

      <div className="space-y-2 mb-4">
        {/* Time */}
        <div className="flex items-center gap-2 text-neutral-700">
          <svg className="w-4 h-4 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-sm">
            {t.slots.time}: <span className="font-semibold">{slot.startTime}</span>
          </span>
        </div>

        {/* Duration */}
        <div className="flex items-center gap-2 text-neutral-700">
          <svg className="w-4 h-4 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          <span className="text-sm">
            {t.slots.duration}: <span className="font-semibold">{slot.duration} {t.slots.minutes}</span>
          </span>
        </div>

        {/* Notes */}
        {slot.notes && (
          <div className="mt-3 p-3 bg-neutral-50 rounded-lg">
            <p className="text-sm text-neutral-600">
              {language === 'ja' && slot.notesJa ? slot.notesJa : slot.notes}
            </p>
          </div>
        )}
      </div>

      {/* Action Button */}
      {isAvailable && onRequestBooking && (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onRequestBooking(slot)}
          className="w-full py-2.5 px-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-medium rounded-lg hover:from-primary-600 hover:to-primary-700 transition-all shadow-sm"
          aria-label={`Request booking for ${formattedDate} at ${slot.startTime}`}
        >
          {t.slots.requestBooking}
        </motion.button>
      )}
    </motion.div>
  );
}

